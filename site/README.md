# AZGARD

Fictional real-estate concept by Xabara Studio: three homes, one day of light. Static site, no build step.

```bash
cd site && python3 -m http.server 8080
```

- `index.html`, `style.css`, `main.js`: page, scroll progress, clock, demo form.
- `walk.js`: desktop hero. Moves a camera through five stills using their depth maps (WebGL2).
- `assets/`: web images. `film/`: Blender scenes, full-quality anchors, asset packer, Flow prompts.

Phones, reduced motion, data saver, slow connections and browsers without WebGL2 get still images instead.
Every home, name and place is invented. Fonts: Sofia Sans (SIL OFL). 3D assets: Poly Haven (CC0).

## Rendered film version

`film.html` plays 120 frames of a real Blender animation on a canvas as you scroll. It is separate from the prototype in `index.html`.

- `film/azgard-film.mp4`: 5 s, 1920x1080, 24 fps. The earlier 720p film, frames and page are in `backup-720p/`.
- `sequence/d/`: 120 desktop frames. `sequence/m/`: 61 portrait phone frames (every second frame plus the last).
- Rebuild: `film/animate.py` renders (resumable), `film/frames.py` exports.
