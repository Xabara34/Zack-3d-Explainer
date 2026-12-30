# Halflight stills

Fictional homes modelled in code and rendered with Blender Cycles on CPU. Models, textures and skies: [Poly Haven](https://polyhaven.com) (CC0).

```bash
uv venv --python 3.13 .venv && uv pip install --python .venv/bin/python bpy==5.3.1 pillow scipy
.venv/bin/python get_assets.py "$PWD/assets"
mkdir -p out
.venv/bin/python house.py --a "$PWD/assets" --o "$PWD/out" --only 01_pool_dawn     # one still, about 4 minutes on 4 cores
.venv/bin/python house.py --a "$PWD/assets" --o "$PWD/out" --depth                 # all depth maps, under a minute
.venv/bin/python penthouse.py --a "$PWD/assets" --o "$PWD/out"
.venv/bin/python pack.py out ../assets anchors
```

`kit.py` holds shared materials and helpers. `preview/` is the first direction test.
