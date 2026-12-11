import math
import struct
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SFX_DIR = ROOT / "public" / "sfx"
SAMPLE_RATE = 44100


def write_wav(path: Path, samples: list[float]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        frames = bytearray()
        for s in samples:
            clamped = max(-1.0, min(1.0, s))
            frames.extend(struct.pack("<h", int(clamped * 32767)))
        wf.writeframes(bytes(frames))


def generate_ambient_bgm(duration_sec: float = 12.0) -> list[float]:
    """Warm, soft storytelling harmonic pad that loops seamlessly."""
    total = int(SAMPLE_RATE * duration_sec)
    # Gentle D-major / B-minor warm frequencies (Hz)
    chords = [
        (146.83, 220.00, 293.66, 369.99),  # Dmaj7
        (123.47, 185.00, 246.94, 329.63),  # Bm7
        (196.00, 246.94, 293.66, 369.99),  # Gmaj7
        (164.81, 220.00, 277.18, 329.63),  # A6
    ]
    seg_len = total // len(chords)
    samples = []
    for i in range(total):
        t = i / SAMPLE_RATE
        c_idx = min(i // seg_len, len(chords) - 1)
        local_pos = (i % seg_len) / seg_len
        # Smooth cross-fade envelope per chord
        env = math.sin(local_pos * math.pi) ** 0.45
        freqs = chords[c_idx]
        val = sum(math.sin(2.0 * math.pi * f * t) for f in freqs) / len(freqs)
        # Soft sub-warmth
        val = val * 0.28 * env
        samples.append(val)
    return samples


def generate_whoosh(duration_sec: float = 0.35) -> list[float]:
    total = int(SAMPLE_RATE * duration_sec)
    samples = []
    phase = 0.0
    for i in range(total):
        p = i / total
        freq = 280.0 - 180.0 * p
        phase += 2.0 * math.pi * freq / SAMPLE_RATE
        env = math.sin(p * math.pi) ** 1.5
        samples.append(math.sin(phase) * env * 0.25)
    return samples


def generate_ding(duration_sec: float = 0.65) -> list[float]:
    total = int(SAMPLE_RATE * duration_sec)
    samples = []
    for i in range(total):
        t = i / SAMPLE_RATE
        env = math.exp(-t * 6.0)
        val = (
            0.6 * math.sin(2.0 * math.pi * 880.0 * t)
            + 0.3 * math.sin(2.0 * math.pi * 1318.5 * t)
            + 0.15 * math.sin(2.0 * math.pi * 1760.0 * t)
        )
        samples.append(val * env * 0.45)
    return samples


def main() -> None:
    write_wav(SFX_DIR / "bgm.wav", generate_ambient_bgm())
    write_wav(SFX_DIR / "whoosh.wav", generate_whoosh())
    write_wav(SFX_DIR / "ding.wav", generate_ding())
    print(f"Generated BGM and SFX in {SFX_DIR}")


if __name__ == "__main__":
    main()
