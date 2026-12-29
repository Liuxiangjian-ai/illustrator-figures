# Illustrator Figures · 通用图稿排版

**简体中文** · [English](README.en.md) · [运行示例](#运行示例) · [操作指南](docs/USAGE.md)

把不同软件导出的图表排成一张**能在 Adobe Illustrator 中继续编辑的组图**。把原稿和排版要求交给助手，拿到一个 `BuildFigures.jsx`，在 Illustrator 中运行一次。脚本会保存原生 `.ai` 文件，重新打开检查，默认导出白底 600 dpi PNG。

## 从一页 PPT 的六张图片到一张可编辑组图

<table>
  <thead>
    <tr><th width="100%" align="center">排版前 · PowerPoint</th></tr>
  </thead>
  <tbody>
    <tr><td align="center" valign="middle"><a href="docs/images/film-before.png"><img width="100%" src="docs/images/film-before.png" alt="PPT 中的六张图大小不一，字体和配色各异，中间的吸水率折线图遮住了两张柱状图。"></a></td></tr>
  </tbody>
</table>

<table>
  <thead>
    <tr><th width="100%" align="center">排版后 · Illustrator</th></tr>
  </thead>
  <tbody>
    <tr><td align="center" valign="middle"><a href="docs/images/film-after.png"><img width="100%" src="docs/images/film-after.png" alt="六个分图按 a 到 f 排成三行两列，每一行左侧是曲线，右侧是对应的柱状图，四组配方跨图同色。"></a></td></tr>
  </tbody>
</table>

[放大看排版前](docs/images/film-before.png) · [放大看排版后](docs/images/film-after.png) · [试用六图脚本](examples/film/BuildFigures.jsx)

> 只用 PPT 里嵌入的六张图片，把曲线图和对应的柱状图排在同一行。每种配方在所有图中都用同一种颜色，统一柱宽、线宽、坐标轴字体和字号。

看 **F3** 这一组。图 **a** 里的珊瑚色曲线，对应图 **b** 里同色的柱子。沿着这个颜色，还能在下面两行找到 F3。整张图有 **6 个图层、42 个分组、204 条路径和 106 段可编辑文字**。打开 `Film.ai`，展开 `e  Water uptake` 图层，选中 `F3 uptake`，就能把这条曲线和它的标记一起移动。

本例使用模拟的薄膜性能数据。PPT 内有六张独立的 PNG，提取后可以看到幻灯片上被遮挡的部分。从像素重建的曲线有读图误差，需要精确数值时请提供原始数据。

## 运行示例

准备好桌面版 Illustrator、可写文件夹和下表中的字体即可。三个示例都能独立运行，无需安装 Python、Node.js 或 AI 助手。

1. 下载并解压仓库，从下表任选一个示例，**只复制它的 `BuildFigures.jsx`** 到可写文件夹。也可以在 GitHub 的脚本页面点击 **Download raw file** 下载原文件。
2. 在 Illustrator 中选择 **文件 → 脚本 → 其他脚本**，选中刚才的 JSX。
3. 在脚本旁的 `AI_output/` 中查看 AI、PNG 和运行日志 `check.txt`。再次运行时，脚本会新建 `AI_output_2/` 等编号文件夹。

| 单文件脚本 | 画板尺寸 | 所需字体 | PNG 目标分辨率 |
| --- | --- | --- | --- |
| [薄膜性能六图](examples/film/BuildFigures.jsx) | 510 × 516 pt | Arial 常规与粗体 | 600 dpi |
| [气象组图](examples/weather/BuildFigures.jsx) | 180 × 63 mm | Arial 常规与粗体 | 600 dpi |
| [博物馆导览图](examples/museum/BuildFigures.jsx) | 170 × 50 mm | Segoe UI Semibold | 300 dpi |

图元已经写入脚本。仓库中的 `data/`、`groups/` 和可选的 `styles/` 方便修改后重新生成脚本。`assets/` 下的文件是生成脚本用的模板。

## 用自己的文件排版

把**完整的 `illustrator-figures` 文件夹**放入助手的技能目录，或放进项目中让助手读取 [SKILL.md](SKILL.md)。助手需要能读写文件和运行脚本。到 Illustrator 这一步，只需带上生成的单个 JSX。

> 请用 `$illustrator-figures` 把 PPT 第 2 页的四张图排成两行两列，成品总宽 170 mm。以第一张图为样稿，统一字体和线宽。保留原始数值、坐标范围、单位和分图顺序，每个分图单独建图层。

| 手头的素材 | 可以怎样处理 |
| --- | --- |
| 单画板 AI、矢量 PDF | 在副本上修改，复核外链资源、字体替换和已转曲的文字。 |
| PowerPoint、Word | 清点页面、图注和嵌入对象，提取指定内容后重排。 |
| PNG、JPEG、TIFF 或截图 | 照片保留原始像素，能核实的文字和图形可以单独重建。 |
| 多张图稿 | 一个脚本可批量生成多个独立文件，统一命名和导出设置。 |

默认输出可编辑 AI 和白底 600 dpi PNG。即使用 PPT 作为输入，助手也不会主动询问是否需要 PPT。需要按分图分组的可编辑 PPT 时，可以在排版时提出，也可以稍后补做。

JSX 可能内嵌源文件，分享前请确认接收者可以查看其中的素材。

## 更多示例

### 两张气象图，共用一个图例

[![排版前的两张气象图使用不同的字体和颜色。排版后绘图区对齐，共用图例，海岸站统一为青色，内陆站统一为橙色。](docs/images/weather-zh.png)](examples/weather/preview.svg)

[矢量预览](examples/weather/preview.svg) · [原始折线图](examples/weather/source/temperature.svg) · [原始柱状图](examples/weather/source/rainfall.svg) · [示例数据](examples/weather/source/weekly.csv)

两版使用同一组 28 个模拟观测值。[图元文件](examples/weather/data/Weather.txt)和[分组清单](examples/weather/groups/Weather.txt)定义了 3 个图层、12 个分组、30 段文字和 42 条路径。展开 `A - Daily high` 图层，选中 `Coast line`，就能单独修改海岸站的气温曲线和标记。

**也可以在 PowerPoint 里试。** 打开 [Weather.pptx](examples/weather/Weather.pptx)，在「选择窗格」中隐藏 `Shared legend` 分组，两张图会留在原位。文字和路径都能单独编辑。

### 单独移动导览图中的一个站点

![博物馆导览图从左到右排列入口、展厅、商店和出口，用三个箭头连接四个站点。](examples/museum-preview.png)

打开 `Museum_Route_v1.ai`，展开 `Museum stops` 图层。进入 `Stop 02 - Gallery` 分组，可以单独改文字，也可以把图标、文字和底色一起移动。三支箭头分别放在 `Route arrows` 图层的三个组中。

## 在本地生成脚本并核验成图

在仓库根目录使用 Python 3.10 或更高版本运行下面的命令，把[图元](examples/film/data/Film.txt)、[分组](examples/film/groups/Film.txt)和[样式](examples/film/styles/Film.json)写进单个脚本。每次为 `--out` 指定一个新目录。

```sh
python scripts/prepare.py --drawings examples/film --out ../film_job --dpi 600
```

在 Illustrator 中运行 `../film_job/BuildFigures.jsx`。导出完成后，执行以下命令核对复开日志，并从 AI 的 PDF 兼容内容渲染带分辨率信息的 PNG。

```sh
python -m pip install -r requirements.txt
python scripts/verify.py ../film_job/AI_output --out ../film_qa --dpi 600
```

查看 `../film_qa/report.json`，对照原稿检查文字、裁切和配色。

[安装与常见问题](docs/USAGE.md) · [助手工作流程](SKILL.md) · [版式与图元规范](references/workflow.md) · [可编辑 PPT](references/ppt.md)
