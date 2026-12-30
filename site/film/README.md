# Halflight film (visual direction test)

Fictional concept house, modelled in code and rendered with Blender Cycles on CPU. No paid services.
Models, textures and skies: [Poly Haven](https://polyhaven.com) (CC0).

```bash
uv venv --python 3.13 .venv && uv pip install --python .venv/bin/python bpy==5.3.1
.venv/bin/python get_assets.py "$PWD/assets"
.venv/bin/python house.py --a "$PWD/assets" --o "$PWD/out/f" --t 0,0.5,1 --w 1600 --s 64 --hdri industrial_sunset_02_puresky --ev .35
```

`--t` lists positions along the camera path (0 = across the pool, 1 = in the living room).
