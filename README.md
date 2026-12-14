# 湖南理工大学三维校园导览

**[在线漫游](https://lewton-chenjun.github.io/hnist-campus-3d/)** · [荷花池](https://lewton-chenjun.github.io/hnist-campus-3d/?camera=lotus&season=summer) · [云梦雪夜](https://lewton-chenjun.github.io/hnist-campus-3d/?camera=plaza&season=winter&time=19%3A00)

[单文件离线版](https://lewton-chenjun.github.io/hnist-campus-3d/?downloads=1) · [完整离线版](https://lewton-chenjun.github.io/hnist-campus-3d/HNIST-offline.zip) · [21–23 号学生公寓](https://lewton-chenjun.github.io/hnist-campus-3d/?camera=s21)

## 关于这个项目（说明）

本项目是作者测试新模型一句话生成出来的业余小作品，用来打发额度、纯属图一乐。场景与代码主要由 GPT 基于公开地图和网络资料生成。所参考的街景、平面图及公开照片大多年代较早，可能与校区如今的实际建筑外观存在出入。此外，模型中仍难免存在部分穿模 Bug、细节偏差或缺少一手实景核实的地方，仅供线上云逛娱乐，请勿作为精确测绘或实地导航依据。

## 欢迎纠错

如果你也是湖理校友或在校生，逛的时候发现了明显的穿模、漏楼，或者手头有 [待补机位](https://github.com/lewton-chenjun/hnist-campus-3d/blob/main/docs/views.md) 的近照，欢迎直接 [提交校对 Issue](https://github.com/lewton-chenjun/hnist-campus-3d/issues/new?template=correction.yml) 反馈（等下次测试中转站时继续处理）。

请仅分享有权公开的照片，避开人脸、车牌、宿舍内部及其他个人信息。

![校园鸟瞰](docs/preview.jpg)

## 离线版

在线页面左上角点「离线版与说明」即可下载。单文件版只需要一个 HTML，完整版解压后打开 `index.html`，还可单独浏览照片、阅读文档或修改源码。两个版本均可在无网络环境下使用搜索、模拟路线、四季与取景功能。外部全景与提交反馈需要联网。

## 风过柳岸

[体验南湖大风](https://lewton-chenjun.github.io/hnist-campus-3d/?camera=315,5.8,3,337,6.7,9&season=summer&weather=wind&motion=1&time=09%3A40) · [秋日公寓区](https://lewton-chenjun.github.io/hnist-campus-3d/?camera=s21&season=autumn&weather=wind&motion=1)

在天气菜单选择「大风」，或在「取景」里选择「南湖柳岸」和「大风」。风沿湖岸向前推进，树梢、柳条和叶尖会分层摆动。晴天为微风，雨天风力居中。冬季保留落叶树的枝干和常绿树的积雪。若动画已暂停或系统偏好减少动态效果，可在天气菜单中恢复动画。

## 漫游与取景

点击建筑或按 `/` 搜索地点。鸟瞰模式下拖动旋转，滚轮缩放。按 `WASD` 步行或飞行。右上角可以调节四季、天气与北京时间。打开「取景」可选择机位、保存 PNG 或复制当前视角链接。

## 南院生活区与南湖柳岸

21、22、23 号公寓按从南向北的顺序排列。六层楼体以 20 号楼为参考，电梯井、楼牌和入口按示意绘制。模型不含室内。

![南院生活区](docs/apartments.jpg)

![南湖柳岸](docs/willow.jpg)

## 本地构建

使用 Node.js 18 或以上版本运行 `node tools/build.cjs` 和 `node tools/check.cjs`。无需安装 npm 依赖。公开版仅提供用于渲染的场景数据，建筑、道路和高程均为示意。站点由 `gh-pages` 分支发布。

构建后可用 Python 3.9 或以上版本运行 `python tools/offline.py` 生成离线包。

如需测试树木风动，可在已安装 Edge 和 Playwright Core 的环境下执行 `node tools/wind-check.cjs`。测试只绘制树干和树冠，比较不同风力下的帧差，另检查根部、暂停和冬季落叶。

## 致谢

使用 [Three.js](src/vendor/THREE-LICENSE.txt) r160。交互、取景等参考 [bjut-pingleyuan-3d](https://github.com/zhangdedao/bjut-pingleyuan-3d)（[许可](src/vendor/REFERENCE-LICENSE.txt)）。实景照片与全景的权利归各自权利人所有。

树叶几何取样于 Poly Haven 的 [Shrub 01](https://polyhaven.com/a/shrub_01)、[02](https://polyhaven.com/a/shrub_02)、[03](https://polyhaven.com/a/shrub_03) 和 [04](https://polyhaven.com/a/shrub_04)（[CC0](https://polyhaven.com/license)）。从叶片轮廓和反射色提取截面，生成带弯曲与风动的独立叶片。远景简化以兼顾设备性能。
