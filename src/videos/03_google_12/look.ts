import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

// Dynamic lighting shifts across the story
export const STORE_FX = false;
export const TOD: [number, Tod][] = [
  [0, 'day'],
  [R.setup, 'golden'],
  [R.owner, 'day'],
  [R.reward, 'golden'],
  [R.ending, 'golden'],
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number],
  lampPt: [0, 2.25, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number],
  warm: [0, 2.7, 0] as [number, number, number],
};

/** Mild late-night tint during the 1:20 AM domain browsing beats */
export const MOOD = (_f: number) => 0;
