# Ricks Clips Color & Lighting Design Rules

## Core Target Numbers
- **Overall frame luma:** Keep between **100 and 130** (cinematic slightly moody key — never washed out white).
- **Character faces:** Always the **brightest** element in frame (`#FFFFFF`, `NoToneMapping` / `flatHead: true`, zero AO darkening on faces).
- **Contrast:** Aim for **165–201** using a gentle S-curve (`contrast ~1.15`).
- **Dynamic lighting shifts:** Shift luma mood across shots (target luma IQR **6.1–13.5** — e.g. bright day for setup, golden hour for escalation, deep cool blue for late-night twist).

## Ink Outline Rules
- **Characters ONLY:** Dark warm brown `#2A1612` (never pure `#000000`), consistent **`4.5 px`** screen-space outline at 1000 px frame height.
- **3D Props & Backgrounds:** **NO ink outlines** on PBR furniture/walls — lit 3D world vs flat inked characters creates the signature Ricks Clips depth contrast.
- **Linear-to-sRGB Fix:** When rendering into `HalfFloatType` offscreen targets, apply `c = pow(max(c, vec3(0.0)), vec3(1.0 / 2.2));` before compositing ink outlines.

## Lighting Rig Recipe
- **Key Light (Sun / Window):** Warm golden `#FFD29D` at `45°` side-angle casting soft PCF shadows.
- **Fill / Rim:** Cool slate `#7CA5D4` at low intensity (`0.35–0.55`) to carve dark silhouettes cleanly off the wall.
- **Environment:** `RoomEnvironment` at `0.55` + subtle `n8ao` ambient occlusion + ACES tone mapping + subtle HDR bloom on lamps/screens only.
