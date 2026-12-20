#!/usr/bin/env python3
"""Generate narration voiceover using kokoro-onnx (Hindi/Hinglish/English).
Usage:
  python3 tools/generate_voice_kokoro.py --text-file script.txt --out public/my_video/voice.wav --voice hm_omega --lang hi
"""
import argparse, os, sys
import numpy as np, soundfile as sf

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--text-file", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--voice", default="hm_omega")
    ap.add_argument("--lang", default="hi")
    ap.add_argument("--speed", type=float, default=1.0)
    ap.add_argument("--model", default="kokoro_models/kokoro-v1.0.fp16.onnx")
    ap.add_argument("--voices", default="kokoro_models/voices-v1.0.bin")
    args = ap.parse_args()

    from kokoro_onnx import Kokoro
    text = open(args.text_file, encoding="utf-8").read().strip()
    if not text:
        sys.exit("Script file is empty.")

    kokoro = Kokoro(args.model, args.voices)
    chunks = [ln.strip() for ln in text.splitlines() if ln.strip()]
    parts = []
    sr = 24000
    pause = np.zeros(int(sr * 0.18), dtype=np.float32)
    for idx, ch in enumerate(chunks, 1):
        samples, sr = kokoro.create(ch, voice=args.voice, speed=args.speed, lang=args.lang)
        parts.append(np.asarray(samples, dtype=np.float32))
        parts.append(pause)
        print(f"[{idx}/{len(chunks)}] synthesized {len(samples)/sr:.2f}s")

    audio = np.concatenate(parts)
    os.makedirs(os.path.dirname(args.out) or ".", exist_ok=True)
    sf.write(args.out, audio, sr)
    print(f"Saved {args.out} ({len(audio)/sr:.2f}s @ {sr} Hz)")

if __name__ == "__main__":
    main()
