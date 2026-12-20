import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: 'google12/voice.wav',
  bed: null,
};

export const useSetData = () => useMats();

const BOARDS: Record<string, {title: string; sub: string; bg: string; accent: string; fg: string}> = {
  hook:    {title: 'GOOGLE.COM',     sub: 'BOUGHT FOR $12!',    bg: '#14213d', accent: '#fca311', fg: '#ffffff'},
  date:    {title: 'SEPT 2015',      sub: 'TRUE STORY',         bg: '#2b2d42', accent: '#ef233c', fg: '#edf2f4'},
  setup:   {title: 'GOOGLE DOMAINS', sub: '1:20 AM BROWSING',   bg: '#1b263b', accent: '#4ea8de', fg: '#e0e1dd'},
  search:  {title: 'SEARCH...',      sub: 'google.com',         bg: '#0f172a', accent: '#38bdf8', fg: '#ffffff'},
  expect:  {title: 'ALREADY TAKEN',  sub: 'Expected...',        bg: '#334155', accent: '#94a3b8', fg: '#f8fafc'},
  avail:   {title: 'AVAILABLE ✓',    sub: 'PRICE: $12.00',      bg: '#064e3b', accent: '#34d399', fg: '#ffffff'},
  buy:     {title: 'ADD TO CART',    sub: 'CHECKOUT -> $12',    bg: '#1e3a8a', accent: '#facc15', fg: '#ffffff'},
  paid:    {title: 'PAYMENT DONE!',  sub: 'ORDER CONFIRMED',    bg: '#14532d', accent: '#4ade80', fg: '#ffffff'},
  alerts:  {title: 'ALERT! 99+',     sub: 'SEARCH CONSOLE',     bg: '#7f1d1d', accent: '#fbbf24', fg: '#ffffff'},
  owner:   {title: 'OWNER: SANMAY',  sub: 'FOR 1 MINUTE',       bg: '#312e81', accent: '#a78bfa', fg: '#ffffff'},
  power:   {title: 'FULL ACCESS?',   sub: 'HIS CHOICE',         bg: '#1e293b', accent: '#f97316', fg: '#ffffff'},
  report:  {title: 'REPORTED BUG',   sub: 'GOOGLE SECURITY',    bg: '#0c4a6e', accent: '#38bdf8', fg: '#ffffff'},
  refund:  {title: 'REFUNDED',       sub: '$12 RETURNED',       bg: '#1f2937', accent: '#22c55e', fg: '#ffffff'},
  reward:  {title: '$6,006.13',      sub: '= G O O G L E',      bg: '#422006', accent: '#facc15', fg: '#ffffff'},
  twist:   {title: 'BIG TWIST!',     sub: 'WAIT FOR IT...',     bg: '#581c87', accent: '#f472b6', fg: '#ffffff'},
  charity: {title: 'DONATED ALL',    sub: 'ART OF LIVING INDIA', bg: '#065f46', accent: '#fde047', fg: '#ffffff'},
  double:  {title: '2X REWARD!',     sub: 'DOUBLED BY GOOGLE',  bg: '#7c2d12', accent: '#fbbf24', fg: '#ffffff'},
  ending:  {title: '$12 -> LEGEND',  sub: 'HONESTY WINS',       bg: '#111827', accent: '#34d399', fg: '#ffffff'},
};

const StoryBoard: React.FC<{shotName: string}> = ({shotName}) => {
  const tex = useMemo(() => {
    const info = BOARDS[shotName] || BOARDS.hook;
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 512;
    const g = c.getContext('2d')!;
    // Background card
    g.fillStyle = info.bg;
    g.fillRect(0, 0, c.width, c.height);
    // Bold border frame
    g.strokeStyle = info.accent;
    g.lineWidth = 24;
    g.strokeRect(20, 20, c.width - 40, c.height - 40);
    // Title
    g.fillStyle = info.fg;
    g.font = 'bold 96px Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(info.title, c.width / 2, c.height / 2 - 48, c.width - 110);
    // Subtitle pill
    g.fillStyle = info.accent;
    g.fillRect(140, c.height / 2 + 42, c.width - 280, 96);
    g.fillStyle = '#0b1120';
    g.font = 'bold 54px Arial, sans-serif';
    g.fillText(info.sub, c.width / 2, c.height / 2 + 92, c.width - 310);

    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, [shotName]);

  return (
    <group position={[0, 2.95, 5.4]}>
      {/* Dark inked frame backing */}
      <mesh position={[0, 0, -0.06]}>
        <boxGeometry args={[3.5, 1.85, 0.1]} />
        <meshStandardMaterial color="#18181b" roughness={0.7} />
      </mesh>
      {/* Dynamic screen face */}
      <mesh>
        <planeGeometry args={[3.25, 1.62]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      {/* Two stand legs */}
      <mesh position={[-1.25, -1.9, -0.06]}>
        <boxGeometry args={[0.14, 2.1, 0.12]} />
        <meshStandardMaterial color="#27272a" />
      </mesh>
      <mesh position={[1.25, -1.9, -0.06]}>
        <boxGeometry args={[0.14, 2.1, 0.12]} />
        <meshStandardMaterial color="#27272a" />
      </mesh>
    </group>
  );
};

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (
  <>
    <Set m={d} f={f} />
    <Town tod={tod} />
    <StreetClock hours={st.clock} />
    <StoryBoard shotName={st.shotName} />
    {st.cars.map((c, i) => <Car key={i} c={c} />)}
  </>
);

export const SetAfter: React.FC<P> = () => null;
