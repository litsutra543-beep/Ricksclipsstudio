import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  shotName: string;
};

const lerpX = (a: number, b: number, lf: number, start: number, dur: number) => {
  const u = Math.max(0, Math.min(1, (lf - start) / Math.max(1, dur)));
  const e = u * u * (3 - 2 * u);
  return a + (b - a) * e;
};

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [
    {p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
    {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#a8443a'},
  ];
  const Mt: MeterP[] = [];
  const extra: string[] = [];

  switch (s.name) {
    case 'hook':
      P.push({
        who: 'babu',
        p: [lerpX(-1.35, -0.45, lf, 0, 38), 0, 7.6],
        ...seq(lf, [[0, 'run', 'surprised'], [38, 'present', 'proud'], [85, 'eureka', 'happy'], [135, 'explain', 'smirk'], [180, 'celebrate', 'proud']]),
        gaze: 'cam',
      });
      P.push({
        who: 'goldman',
        p: [0.95, 0, 7.8],
        ...seq(lf, [[0, 'shock', 'shocked'], [55, 'facepalm', 'confused'], [120, 'panic', 'panicked'], [175, 'shrug', 'sad']]),
        fx: lf < 55 ? 'double_exclaim' : lf < 120 ? 'question' : 'alarm',
        gaze: 'cam',
      });
      break;
    case 'date':
      P.push({who: 'babu', p: [-0.35, 0, 7.6], ...seq(lf, [[0, 'explain', 'smirk'], [50, 'point', 'happy'], [105, 'think', 'smirk']]), gaze: 'cam'});
      P.push({who: 'youngman', p: [0.9, 0, 7.9], ...seq(lf, [[0, 'lookSide', 'surprised'], [60, 'shock', 'surprised']]), gaze: 'cam'});
      extra.push('sepia');
      break;
    case 'setup':
      P.push({
        who: 'babu',
        p: [lerpX(-1.4, -0.25, lf, 0, 55), 0, 7.5],
        ...seq(lf, [[0, 'sneak', 'smirk'], [55, 'typeLaptop', 'neutral'], [115, 'think', 'smirk'], [175, 'explain', 'happy']]),
        gaze: 'cam',
      });
      break;
    case 'search':
      P.push({who: 'babu', p: [-0.25, 0, 7.5], ...seq(lf, [[0, 'typeLaptop', 'smirk'], [55, 'point', 'wink'], [105, 'think', 'happy']]), gaze: 'cam'});
      break;
    case 'expect':
      P.push({who: 'babu', p: [-0.25, 0, 7.5], ...seq(lf, [[0, 'shrug', 'neutral'], [35, 'cross', 'smirk'], [70, 'wink', 'happy']]), gaze: 'cam'});
      break;
    case 'avail':
      P.push({who: 'babu', p: [-0.2, 0, 7.5], ...seq(lf, [[0, 'shock', 'jaw_drop'], [32, 'point', 'amazed'], [75, 'eureka', 'excited'], [115, 'celebrate', 'laugh']]), fx: lf < 32 ? 'sweat_exclaim' : lf < 75 ? 'stars' : 'burst', gaze: 'cam'});
      break;
    case 'buy':
      P.push({who: 'babu', p: [-0.3, 0, 7.5], ...seq(lf, [[0, 'typeLaptop', 'smirk'], [55, 'think', 'neutral'], [105, 'point', 'wink'], [155, 'bounce', 'happy']]), gaze: 'cam'});
      break;
    case 'paid':
      P.push({who: 'babu', p: [-0.25, 0, 7.5], ...seq(lf, [[0, 'celebrate', 'surprised'], [40, 'flex', 'proud']]), gaze: 'cam'});
      break;
    case 'alerts':
      P.push({who: 'babu', p: [-0.45, 0, 7.6], ...seq(lf, [[0, 'panic', 'panicked'], [55, 'shock', 'scared'], [120, 'facepalm', 'worried']]), fx: lf < 55 ? 'alarm' : 'sweat_lines', gaze: 'cam'});
      P.push({
        who: 'cop',
        p: [lerpX(1.65, 0.85, lf, 0, 48), 0, 7.8],
        ...seq(lf, [[0, 'run', 'furious'], [48, 'point', 'angry'], [110, 'panic', 'shocked']]),
        fx: lf < 48 ? 'steam' : lf < 110 ? 'vein' : 'exclaim',
        gaze: 'cam',
      });
      break;
    case 'owner':
      P.push({who: 'babu', p: [-0.35, 0, 7.5], ...seq(lf, [[0, 'proud', 'proud'], [55, 'flex', 'smug'], [120, 'present', 'wink']]), gaze: 'cam'});
      P.push({who: 'goldman', p: [0.72, 0, 7.8], ...seq(lf, [[0, 'facepalm', 'confused'], [65, 'slump', 'crying'], [130, 'panic', 'panicked']]), fx: lf < 65 ? 'question' : lf < 130 ? 'tears' : 'alarm', gaze: 'cam'});
      break;
    case 'power':
      P.push({who: 'babu', p: [-0.3, 0, 7.5], ...seq(lf, [[0, 'think', 'smirk'], [55, 'cross', 'smug'], [110, 'flex', 'proud']]), gaze: 'cam'});
      P.push({who: 'goldman', p: [0.9, 0, 7.8], ...seq(lf, [[0, 'panic', 'worried'], [70, 'shock', 'worried']]), gaze: 'cam'});
      break;
    case 'report':
      P.push({who: 'babu', p: [-0.45, 0, 7.6], ...seq(lf, [[0, 'typeLaptop', 'happy'], [55, 'explain', 'proud'], [105, 'bow', 'happy']]), gaze: 'cam'});
      P.push({who: 'goldman', p: [0.85, 0, 7.7], ...seq(lf, [[0, 'shock', 'surprised'], [50, 'celebrate', 'happy']]), gaze: 'cam'});
      break;
    case 'refund':
      P.push({who: 'babu', p: [-0.45, 0, 7.6], ...seq(lf, [[0, 'wave', 'happy'], [55, 'proud', 'proud'], [110, 'wink', 'happy']]), gaze: 'cam'});
      P.push({who: 'goldman', p: [0.85, 0, 7.7], ...seq(lf, [[0, 'explain', 'happy'], [55, 'present', 'proud'], [110, 'bow', 'happy']]), gaze: 'cam'});
      break;
    case 'reward':
      P.push({who: 'goldman', p: [0.85, 0, 7.7], ...seq(lf, [[0, 'present', 'proud'], [65, 'eureka', 'happy'], [130, 'celebrate', 'proud']]), gaze: 'cam'});
      P.push({who: 'babu', p: [-0.45, 0, 7.6], ...seq(lf, [[0, 'shock', 'surprised'], [60, 'bounce', 'happy'], [125, 'celebrate', 'proud']]), gaze: 'cam'});
      break;
    case 'twist':
      P.push({who: 'babu', p: [-0.25, 0, 7.5], ...seq(lf, [[0, 'wink', 'wink'], [38, 'eureka', 'amazed']]), fx: lf < 38 ? 'sparkle' : 'stars', gaze: 'cam'});
      break;
    case 'charity':
      P.push({who: 'babu', p: [-0.75, 0, 7.6], ...seq(lf, [[0, 'present', 'happy'], [60, 'explain', 'proud'], [120, 'bow', 'happy']]), gaze: 'cam'});
      P.push({who: 'kid', p: [0.2, 0, 7.7], ...seq(lf, [[0, 'bounce', 'happy'], [55, 'celebrate', 'happy']]), gaze: 'cam'});
      P.push({who: 'woman', p: [1.05, 0, 7.8], ...seq(lf, [[0, 'wave', 'proud'], [60, 'cheer', 'happy']]), gaze: 'cam'});
      break;
    case 'double':
      P.push({who: 'goldman', p: [0.9, 0, 7.7], ...seq(lf, [[0, 'eureka', 'proud'], [55, 'celebrate', 'happy']]), gaze: 'cam'});
      P.push({who: 'babu', p: [-0.3, 0, 7.5], ...seq(lf, [[0, 'shock', 'surprised'], [45, 'celebrate', 'happy']]), gaze: 'cam'});
      P.push({who: 'kid', p: [-1.1, 0, 7.8], act: 'celebrate', expr: 'happy', gaze: 'cam'});
      break;
    case 'ending':
    default:
      P.push({who: 'babu', p: [-0.35, 0, 7.5], ...seq(lf, [[0, 'celebrate', 'excited'], [60, 'flex', 'laugh'], [120, 'wave', 'proud']]), fx: lf < 60 ? 'burst' : 'sparkle', gaze: 'cam'});
      P.push({who: 'goldman', p: [0.85, 0, 7.7], ...seq(lf, [[0, 'celebrate', 'happy'], [65, 'bow', 'proud'], [125, 'wave', 'happy']]), gaze: 'cam'});
      break;
  }

  autoGaze(P, Mt);
  return {people: P, carts: [], extra, cars: K, meters: Mt, things: {}, clock: 1.33 + f / 30 / 120, nStoryCars: K.length, shotName: s.name};
}
