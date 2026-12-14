# 湖南理工大学三维校园导览

**[在线漫游](https://lewton-chenjun.github.io/hnist-campus-3d/)** · [荷花池](https://lewton-chenjun.github.io/hnist-campus-3d/?camera=lotus&season=summer) · [云梦雪夜](https://lewton-chenjun.github.io/hnist-campus-3d/?camera=plaza&season=winter&time=19%3A00)

## 关于这个项目（说明）

本项目是作者测试新模型一句话生成出来的业余小作品，用来打发额度、纯属图一乐。场景与代码主要由 GPT 基于公开地图和网络资料生成。所参考的街景、平面图及公开照片大多年代较早，可能与校区如今的实际建筑外观存在出入。此外，模型中仍难免存在部分穿模 Bug、细节偏差或缺少一手实景核实的地方，仅供线上云逛娱乐，请勿作为精确测绘或实地导航依据。

## 欢迎纠错

如果你也是湖理校友或在校生，逛的时候发现了明显的穿模、漏楼，或者手头有 [待补机位](https://github.com/lewton-chenjun/hnist-campus-3d/blob/main/docs/views.md) 的近照，欢迎直接 [提交校对 Issue](https://github.com/lewton-chenjun/hnist-campus-3d/issues/new?template=correction.yml) 反馈（等下次测试中转站时继续处理）。

请仅分享有权公开的照片，避开人脸、车牌、宿舍内部及其他个人信息。

![校园鸟瞰](docs/preview.jpg)

## 漫游与取景

点击建筑或按 `/` 搜索地点。鸟瞰模式下拖动旋转，滚轮缩放。按 `WASD` 步行或飞行。右上角可以调节四季、天气与北京时间。打开「取景」可选择机位、保存 PNG 或复制当前视角链接。

## 本地构建

使用 Node.js 18 或以上版本运行 `node tools/build.cjs` 和 `node tools/check.cjs`。无需安装 npm 依赖。公开版仅提供用于渲染的场景数据，建筑、道路和高程均为示意。站点由 `gh-pages` 分支发布。

## 致谢

使用 [Three.js](src/vendor/THREE-LICENSE.txt) r160。交互、取景等参考 [bjut-pingleyuan-3d](https://github.com/zhangdedao/bjut-pingleyuan-3d)（[许可](src/vendor/REFERENCE-LICENSE.txt)）。实景照片与全景的权利归各自权利人所有。
