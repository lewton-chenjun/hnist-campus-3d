"""Build the offline edition from a reviewed list of public resources."""
import json
import zipfile
import subprocess
from pathlib import Path
from os import chdir

root=Path(__file__).resolve().parents[1]
chdir(root)
for task in ("build","check"):
    subprocess.run(["node", "tools/"+task+".cjs"], check=True)

files="""index.html README.md package.json tools/build.cjs tools/check.cjs tools/offline.py tools/wind-check.cjs
src/index.template.html src/style.css src/data/display.json src/vendor/three.min.js
src/vendor/REFERENCE-LICENSE.txt src/vendor/THREE-LICENSE.txt
docs/views.md docs/preview.jpg docs/apartments.jpg docs/willow.jpg docs/trees.jpg""".split()
files += ['src/app.js', 'src/cast.js', 'src/forest.js', 'src/hill.js', 'src/landmarks.js', 'src/life.js', 'src/parking.js', 'src/precincts.js', 'src/scene.js', 'src/sports.js', 'src/viewfinder.js', 'src/waterfront.js', 'src/weather.js', 'src/yifu.js']
files += ['src/data/'+n for n in ['181.webp', '183.webp', '184.webp', '188.webp', '190.webp', '193.webp', '197.webp', '198.webp', '199.webp', '200.webp', 'bridge.webp', 'corner.webp', 'ground.webp', 'lotus.webp', 'nine.webp', 'north.webp', 'snow.webp', 'sports.webp', 'stage.webp', 'swim.webp', 'teaching.webp', 'yifu.webp']]
out=root/'dist/HNIST-offline.zip'
with zipfile.ZipFile(out,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=7) as z:
    for name in sorted(files):
        src=root/name
        if not src.resolve().is_relative_to(root) or src.is_symlink():
            raise ValueError(name)
        z.write(src,'HNIST/'+name)
    z.writestr('HNIST/离线使用说明.txt',"""湖南理工大学 · 三维校园导览

完整解压后，双击 index.html，用支持 WebGL 的新版 Edge 或 Chrome 打开。
无需服务器或网络。按 / 搜索，拖动旋转，滚轮缩放。取景模式可下载照片。
实景图片位于 src/data，外部全景与校对 Issue 需联网。
本项目仅供云逛娱乐，请勿用作精确测绘或实地导航依据。
项目说明及重建方式见 README.md。""".encode("utf-8-sig"))
with zipfile.ZipFile(out) as z:
    assert z.testzip() is None
    assert z.read("HNIST/index.html")==Path('dist/index.html').read_bytes()
    print(out,len(z.namelist()),'files',out.stat().st_size,'bytes')
