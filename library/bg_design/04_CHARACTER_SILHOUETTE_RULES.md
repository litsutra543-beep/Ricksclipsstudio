# Ricks Clips Character Animation & Silhouette Rules

## Proportions & Canvas Safety
- **Tall canvas (if 2D billboards):** Use `896×1456` or `1024×1664` with generous headroom above hats/crowns — zero hat clipping!
- **Consistent head size:** Keep every character's head the exact same radius (`0.3m` in 3D). Differentiate characters with hats, glasses, ties, outfits, and color palette.
- **Limbs:** Thin dark `#3A2418` arms, `#2B2230` legs, white mitten hands with thumb + dark brown outline.

## Alive Motion Numbers
- **Real walk stride:** `sw = ph * 42`, `up = Math.max(0, ph) * 58` plus torso bob and slight forward lean (`0.04–0.06 rad`).
- **Eye darting:** Boost `lx = look * 26` and animate `look` every **`0.5–0.9s`** toward active targets (screen, prop, co-character, camera).
- **Smooth arms:** Use continuous float blends (`≤ 0.02` step) — never quantize arms to `0.1` steps.
- **Word-synced lip-sync:** Drive mouth open/close with a smooth single `Math.sin(u * Math.PI)` syllable pulse per word from `words.json` — only on the active speaker, closed in gaps.
