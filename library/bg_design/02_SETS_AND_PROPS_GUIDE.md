# Ricks Clips Sets, Depth & Props Guide

## 3-Layer Depth Architecture (Every Shot!)
1. **Foreground (optional frame):** Blurred chair edge, doorframe, desk corner, or lamp (`shallow DOF`).
2. **Midground (Hero Zone):** Character(s) + ONE unmistakable story prop (laptop showing `$12`, vault door, traffic light, receipt). Keep floor clean and uncluttered so silhouettes pop.
3. **Background (Rich Context):** Lit shelves, framed posters, warm windows with light shafts, distant street/buildings. Background saturation should stay **20–30% softer** than hero props.

## Texture & Anti-Glitch Rules
- **Texture size:** Use `1024–2048px` procedural Canvas2D textures with `maxAnisotropy` for signs, brick, wood grain, and monitors.
- **Auto-fit signs:** Always measure text width (`maxWidth` + auto-shrinking font size) so headlines NEVER clip outside sign borders.
- **Zero z-fighting:** Offset every wall poster, decal, door frame, and plinth by at least `+0.02m` from its parent surface — never place coplanar faces!
- **Cache keys:** If a canvas texture changes mid-video (e.g., `AVAILABLE` -> `SOLD`), include the state string in its cache key.
