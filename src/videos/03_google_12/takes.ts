import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  {name: 'hook', why: 'strong opening two-shot with Sanmay and stunned Google exec', keys: [
    K(R.hook, ['babu', 'goldman'], 'FS', 14, 6, 44, {push: 1.07}),
  ]},
  {name: 'date', why: 'flashback tint, push in on Sanmay', keys: [
    K(R.date, ['babu', 'youngman'], 'MS', -16, 4, 42, {push: 1.06}),
  ]},
  {name: 'setup', why: 'Sanmay walking into the scene browsing late at night', keys: [
    K(R.setup, 'babu', 'FS', 18, 6, 44, {push: 1.08}),
  ]},
  {name: 'search', why: 'tighter shot as he searches google.com', keys: [
    K(R.search, 'babu', 'MS', -12, 4, 40, {push: 1.06}),
  ]},
  {name: 'expect', why: 'confident shrug expecting already taken', keys: [
    K(R.expect, 'babu', 'MCU', 12, 2, 38, {push: 1.05}),
  ]},
  {name: 'avail', why: 'shocked reaction on green AVAILABLE $12 screen', keys: [
    K(R.avail, 'babu', 'MS', -18, 4, 40, {push: 1.10}),
  ]},
  {name: 'buy', why: 'Sanmay clicking Add to Cart and paying', keys: [
    K(R.buy, 'babu', 'MS', 14, 4, 40, {push: 1.07}),
  ]},
  {name: 'paid', why: 'punchy reaction when payment succeeds', keys: [
    K(R.paid, 'babu', 'MCU', 0, 2, 36, {push: 1.12}),
  ]},
  {name: 'alerts', why: 'security alert cop walks in startled', keys: [
    K(R.alerts, ['babu', 'cop'], 'FS', -14, 6, 44, {push: 1.06}),
  ]},
  {name: 'owner', why: 'Sanmay flexing as temporary owner while exec slumps', keys: [
    K(R.owner, ['babu', 'goldman'], 'FS', 0, 6, 48, {push: 1.04}),
  ]},
  {name: 'power', why: 'close two-shot on the choice he had', keys: [
    K(R.power, ['babu', 'goldman'], 'MS', -14, 4, 42, {push: 1.06}),
  ]},
  {name: 'report', why: 'Sanmay politely reporting the bug', keys: [
    K(R.report, ['babu', 'goldman'], 'MS', 16, 4, 42, {push: 1.06}),
  ]},
  {name: 'refund', why: 'transaction reversed, $12 refunded', keys: [
    K(R.refund, ['babu', 'goldman'], 'MS', -14, 4, 42, {push: 1.05}),
  ]},
  {name: 'reward', why: 'big reveal of $6,006.13 = GOOGLE', keys: [
    K(R.reward, ['babu', 'goldman'], 'FS', 10, 6, 44, {push: 1.08}),
  ]},
  {name: 'twist', why: 'tight dramatic punch-in on the twist', keys: [
    K(R.twist, 'babu', 'MCU', -10, 2, 36, {push: 1.10}),
  ]},
  {name: 'charity', why: 'warm charity scene with kid and woman', keys: [
    K(R.charity, ['babu', 'kid', 'woman'], 'FS', 14, 6, 46, {push: 1.06}),
  ]},
  {name: 'double', why: 'celebration as Google doubles the donation', keys: [
    K(R.double, ['babu', 'goldman', 'kid'], 'FS', -12, 6, 46, {push: 1.08}),
  ]},
  {name: 'ending', why: 'hero closing shot', keys: [
    K(R.ending, ['babu', 'goldman'], 'MS', 0, 4, 42, {push: 1.09}),
  ]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
