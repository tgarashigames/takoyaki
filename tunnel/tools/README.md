# トンネルのあいだだけ（試作）の作り方

順番: `person.py`（人） → `train.py` → `fixn.py`（車両の面の向き） → `props.py`（鞄・電話・鍵） → `texs.py`（表面） → `bakecar.py 1536 96` と `bakecar.py 0 0 pano`（光） → `pack.py`（`car.bin` と `tex/`）。
作業場所は `/tmp/w`、人の元データは MakeHuman（CC0）の npm `ara3d-data`。
`scene1.cjs` と `scene2.cjs` は、画面を通しで進めて写真を撮る確認用。`index.html#manual` で時計を止めて動かす。
