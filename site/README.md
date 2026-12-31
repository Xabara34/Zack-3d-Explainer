# AZGARD

Website for AZGARD, a fictional residence company. Three homes, each designed around one hour of daylight. Static site, no build step.

```bash
cd site && python3 -m http.server 8080
```

- `index.html`, `style.css`, `main.js`: the site. `homes.js`: residence content and floor plans (demonstration content).
- `sequence/`: the 1080p film as scroll frames (`d/` 120 desktop, `m/` 61 phone). `film/azgard-film.mp4`: the same film as video.
- `assets/`: stills. `film/`: Blender scenes (`house.py`, `house_more.py`, `court.py`, `penthouse.py`), film renderer (`animate.py`), exporters (`frames.py`, `stills.py`).
- `backup-720p/`: earlier 720p film. `prototype/`: earlier depth-based prototype.

Reduced motion or data saver gives a still, stacked version of every section.
Fonts: Sofia Sans (SIL OFL). 3D assets: Poly Haven (CC0).
