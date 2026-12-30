# Halflight

Fictional real-estate concept by Xabara Studio: three homes, one day of light. Static site, no build step.

```bash
cd site && python3 -m http.server 8080
```

- `index.html`, `style.css`, `main.js`: page, scroll progress, clock, demo form.
- `walk.js`: desktop hero. Moves a camera through five stills using their depth maps (WebGL2).
- `assets/`: web images. `film/`: Blender scenes, full-quality anchors, asset packer, Flow prompts.

Phones, reduced motion, data saver, slow connections and browsers without WebGL2 get still images instead.
Every home, name and place is invented. Fonts: Sofia Sans (SIL OFL). 3D assets: Poly Haven (CC0).
