import asyncio
import json
import math
import re
from pathlib import Path

import edge_tts
from mutagen.mp3 import MP3

ROOT = Path(__file__).resolve().parent.parent
CONFIG_PATH = ROOT / "video.config.json"
AUDIO_DIR = ROOT / "public" / "audio"
TIMELINE_PATH = ROOT / "src" / "generated" / "timeline.json"


def clean_narration_for_tts(text: str) -> str:
    """Remove markdown symbols, quotes, and XML entities so TTS never fails."""
    cleaned = re.sub(r"\*\*?\[[^\]]*\]\*?\*?", " ", text)
    cleaned = re.sub(r"[#*_`~\"'“”‘’<>&\\]+", " ", cleaned)
    cleaned = cleaned.replace("…", ", ").replace("...", ", ")
    cleaned = re.sub(r"\s+", " ", cleaned).strip()
    return cleaned


def build_fallback_words(text: str, duration_ms: float) -> list[dict]:
    """Distribute word timestamps proportionally when WordBoundary events are unavailable."""
    tokens = [w for w in text.split() if w.strip()]
    if not tokens:
        return []
    total_chars = sum(max(len(t), 1) for t in tokens)
    cursor = 0.0
    words = []
    for tok in tokens:
        share = (max(len(tok), 1) / total_chars) * duration_ms
        words.append({
            "word": tok,
            "startMs": round(cursor, 1),
            "endMs": round(cursor + share, 1),
        })
        cursor += share
    return words


async def synthesize_scene(scene: dict, voice_cfg: dict, fps: int) -> dict:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    scene_id = scene["id"]
    raw_text = scene.get("narration", "")
    tts_text = clean_narration_for_tts(raw_text) or scene.get("title", "कहानी")
    out_mp3 = AUDIO_DIR / f"{scene_id}.mp3"

    voice_name = scene.get("voiceName") or voice_cfg.get("voiceName", "hi-IN-MadhurNeural")
    rate = scene.get("rate") or voice_cfg.get("rate", "+0%")
    pitch = scene.get("pitch") or voice_cfg.get("pitch", "+0Hz")

    # Try synthesis with retries and fallback
    for attempt in range(4):
        try:
            curr_rate = rate if attempt == 0 else "+0%"
            curr_pitch = pitch if attempt == 0 else "+0Hz"
            communicate = edge_tts.Communicate(tts_text, voice=voice_name, rate=curr_rate, pitch=curr_pitch)
            word_events: list[dict] = []

            with open(out_mp3, "wb") as f:
                async for chunk in communicate.stream():
                    ctype = chunk.get("type")
                    if ctype == "audio":
                        f.write(chunk["data"])
                    elif ctype == "WordBoundary":
                        start_ms = chunk["offset"] / 10_000.0
                        dur_ms = chunk["duration"] / 10_000.0
                        word_events.append({
                            "word": chunk["text"],
                            "startMs": round(start_ms, 1),
                            "endMs": round(start_ms + dur_ms, 1),
                        })

            if out_mp3.exists() and out_mp3.stat().st_size > 500:
                audio_info = MP3(out_mp3)
                duration_ms = audio_info.info.length * 1000.0
                if duration_ms > 100:
                    break
        except Exception as err:
            print(f"Warning: attempt {attempt+1} failed for {scene_id}: {err}")
            await asyncio.sleep(1.5 * (attempt + 1))
    else:
        # Fallback empty sound safeguard if all attempts fail
        duration_ms = 3500.0
        word_events = []

    if not word_events:
        word_events = build_fallback_words(tts_text, duration_ms)

    # Pad 0.45s (approx 14 frames) so transitions never clip the last word
    duration_in_frames = max(int(math.ceil((duration_ms / 1000.0) * fps)) + 14, 48)

    enriched = dict(scene)
    enriched["audioFile"] = f"audio/{scene_id}.mp3"
    enriched["durationMs"] = round(duration_ms, 1)
    enriched["durationInFrames"] = duration_in_frames
    enriched["words"] = word_events
    return enriched


async def main() -> None:
    config = json.loads(CONFIG_PATH.read_text(encoding="utf-8"))
    fps = int(config.get("meta", {}).get("fps", 30))
    voice_cfg = config.get("voice", {})

    scenes_out = []
    for scene in config.get("scenes", []):
        print(f"Generating TTS for {scene['id']}...")
        enriched = await synthesize_scene(scene, voice_cfg, fps)
        scenes_out.append(enriched)

    timeline = dict(config)
    timeline["transitionFrames"] = int(config.get("transitionFrames", 8))
    timeline["scenes"] = scenes_out

    TIMELINE_PATH.parent.mkdir(parents=True, exist_ok=True)
    TIMELINE_PATH.write_text(json.dumps(timeline, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Wrote {TIMELINE_PATH} with {len(scenes_out)} scenes.")


if __name__ == "__main__":
    asyncio.run(main())
