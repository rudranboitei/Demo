"""Regenerates public/audio/attention.mp3 and src/data/voice-timing.json.

pip install kokoro-onnx soundfile   (ffmpeg must be on PATH)
Download kokoro-v1.0.int8.onnx and voices-v1.0.bin from
https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
python scripts/make-voice.py <folder with those two files>
"""
import json, pathlib, subprocess, sys
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

VOICE = "am_michael"  # other male voices: am_fenrir, am_puck, bm_george
LINES = [
    "Attention here!",
    "Notice this.",
    "If you need someone who can design and code,",
    "that's me.",
    "Let's talk.",
]

root = pathlib.Path(__file__).resolve().parents[1]
models = pathlib.Path(sys.argv[1])
kokoro = Kokoro(str(models / "kokoro-v1.0.int8.onnx"), str(models / "voices-v1.0.bin"))

audio, words, at, rate = [], [], 0.0, 24000
for line in LINES:
    samples, rate = kokoro.create(line, voice=VOICE, speed=0.98, lang="en-us")
    length = len(samples) / rate
    parts = line.split()
    total = sum(len(p) for p in parts)
    start = at
    for part in parts:
        words.append({"text": part, "at": round(start, 2)})
        start += length * len(part) / total
    audio += [samples, np.zeros(int(rate * 0.18), dtype=samples.dtype)]
    at += length + 0.18

wav = root / "public/audio/attention.wav"
sf.write(wav, np.concatenate(audio), rate)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-af", "loudnorm=I=-16:TP=-1.5", "-ar", "44100", "-b:a", "96k", wav.with_suffix(".mp3")], check=True)
wav.unlink()
(root / "src/data/voice-timing.json").write_text(json.dumps(words, indent=2) + "\n")
print(f"{at:.1f}s", words[-1])
