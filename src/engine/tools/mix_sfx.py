#!/usr/bin/env python3
"""Mix SFX (+ optional auto-ducked BGM bed) under untouched voice.
usage: mix_sfx.py voice.wav cues.json public/sfx out.wav 0.30 <dur_s> [--bgm bgm.wav] [--bgm-db -22]
"""
import sys, json, argparse, numpy as np, subprocess

ap = argparse.ArgumentParser()
ap.add_argument("voice")
ap.add_argument("cues")
ap.add_argument("sfx_dir")
ap.add_argument("out")
ap.add_argument("ratio", type=float)
ap.add_argument("dur", type=float)
ap.add_argument("--bgm", default="")
ap.add_argument("--bgm-db", type=float, default=-22.0)
args = ap.parse_args()

SR = 48000
def load(p):
    return np.frombuffer(
        subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']),
        np.float32
    ).reshape(-1, 2).copy()

def active_rms(x):
    m = x.mean(1); hop = 480; n = len(m) // hop
    if n == 0:
        return 1e-4
    e = np.sqrt((m[:n * hop].reshape(n, hop) ** 2).mean(1))
    a = e[e > e.max() * 10 ** (-30 / 20)]
    return float(np.sqrt((a ** 2).mean())) if len(a) else 1e-4

V = load(args.voice)
N = int(round(args.dur * SR))
mix = np.zeros((N, 2), np.float32)
mix[:min(N, len(V))] += V[:N]
vr = active_rms(V)
print('voice active RMS', round(20 * np.log10(max(vr, 1e-6)), 2), 'dBFS')

# Optional looped BGM with gentle sidechain ducking under voice
if args.bgm:
    B = load(args.bgm)
    reps = (N // len(B)) + 1
    Bl = np.tile(B, (reps, 1))[:N]
    target_rms = vr * (10 ** (args.bgm_db / 20.0))
    Bl *= target_rms / active_rms(Bl)
    # Build smooth voice activity envelope (duck down to 0.45x when voice speaks)
    env_hop = 960  # 20 ms
    m_v = np.zeros(N, np.float32)
    m_v[:min(N, len(V))] = np.abs(V[:N].mean(1))
    frames = N // env_hop
    rms_v = np.sqrt((m_v[:frames * env_hop].reshape(frames, env_hop) ** 2).mean(1))
    speaking = (rms_v > vr * 0.18).astype(np.float32)
    # Smooth with simple moving average (~240ms)
    win = np.ones(12, np.float32) / 12.0
    sm_speak = np.convolve(speaking, win, mode='same')
    duck_frames = 1.0 - 0.55 * sm_speak
    duck = np.interp(np.arange(N), np.arange(frames) * env_hop, duck_frames).astype(np.float32)
    # Gentle 0.8s fade-out at end
    fo = min(N, int(0.8 * SR))
    duck[-fo:] *= np.linspace(1.0, 0.0, fo, dtype=np.float32)
    mix += Bl * duck[:, None]
    print('mixed BGM', args.bgm, 'at', args.bgm_db, 'dB rel voice (auto-ducked)')

cache = {}
cues_list = json.load(open(args.cues))
for c in cues_list:
    x = cache.get(c['s'])
    if x is None:
        x = load(f"{args.sfx_dir}/{c['s']}.wav")
        x *= args.ratio * vr / active_rms(x)
        cache[c['s']] = x
    i = int(round(c['t'] * SR))
    j = min(N, i + len(x))
    if 0 <= i < N:
        mix[i:j] += x[:j - i]

pk = float(np.abs(mix).max())
print('mix peak', round(20 * np.log10(max(pk, 1e-6)), 2), 'dBFS')
if pk > 0.98:
    mix *= 0.95 / pk
    print('applied safety limiter -> -0.45 dBFS')

subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', args.out], input=mix.tobytes(), check=True)
print('wrote', args.out, len(cues_list), 'cues at', args.ratio, 'x voice')
