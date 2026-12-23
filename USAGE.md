# 操作指南

[返回中文首页](../README.zh-CN.md) · [English user guide](USAGE.en.md) · [输入格式](../references/input.md) · [图元规范](../references/workflow.md) · [PPT 输出](../references/ppt.md)

## 选择工作方式

| 任务 | 所需环境 | 从哪里开始 |
| --- | --- | --- |
| 运行示例或助手生成的单文件脚本 | 桌面版 Illustrator、图中使用的字体、可写目录 | 在 Illustrator 中选择 `BuildFigures.jsx` |
| 用图元重建版面或整理单画板 AI | Python 3.10 或更高版本 | 运行 `prepare.py` |
| 读取 PDF、检查位图、验收 AI 和 PNG | Python、pypdfium2、Pillow | 运行 `intake.py` 或 `verify.py` |
| 处理 Word 和 PowerPoint | 清点 DOCX、PPTX 可用 Python 标准库。导出版面时需 LibreOffice 或原应用导出的同版 PDF | 先确认页码、隐藏页、图题与裁切范围 |
| 生成可编辑 PPT | 本包的演示稿脚本需要 Node.js、可加载的 `@oai/artifact-tool` 和 Python 的 lxml | 查看 [PPT 输出说明](../references/ppt.md) |

助手可以在自己的工作环境里准备脚本。运行脚本的电脑只需安装 Illustrator 和图中使用的字体。运行前请检查来源不明的脚本。

## 只用一个 JSX 运行示例

下载[薄膜性能六图脚本](../examples/film/BuildFigures.jsx)或[气象组图脚本](../examples/weather/BuildFigures.jsx)，把单个 `BuildFigures.jsx` 放在可写文件夹。在 Illustrator 中选择 **文件 → 脚本 → 其他脚本**，选中这个文件。成功后，新建的 `AI_output/` 中会有 AI、PNG 和 `check.txt`。`assets/` 中的模板还没有填入图稿。

脚本内嵌图元、字体名称、样式、任务清单和目标分辨率。用到照片、PDF、AI 等二进制素材时，脚本也会携带它们，并在运行时还原到 `AI_output/input/`。分享脚本和输出文件夹前，请按源文件的保密要求检查内容。字体需要在本机安装。

### 试改薄膜性能六图

打开 `Film.ai`，展开 `b  Peak absorbance` 图层。选中 `F3 and error bar`，可以将柱子、误差线和上下端帽一起移动。修改全局色板中的 `Film F3`，观察各分图中珊瑚色系列的变化。若颜色没有联动，检查日志是否记录了 `RGB swatch fallback`。

对照[原始幻灯片](images/film-before.png)和[排版后截图](images/film-after.png)。原稿包含六张独立图片。[图元文件](../examples/film/data/Film.txt)记录重建的图形和文字，[样式文件](../examples/film/styles/Film.json)定义对象名称、虚线和色板。示例用于演示排版与编辑，定量分析请使用原始数据。

### 试改气象组图

气象组图的画板为 180 × 63 mm，目标分辨率为 600 dpi。[模拟数据表](../examples/weather/source/weekly.csv)和两张原始 SVG 用于核对输入。`prepare.py` 读取[图元](../examples/weather/data/Weather.txt)和[分组](../examples/weather/groups/Weather.txt)生成单文件脚本。改变 CSV 后要先更新图元，复核折线与柱高，再重新生成 JSX。

也可以直接打开[分组可编辑的 PPT 示例](../examples/weather/Weather.pptx)。这个例子包含 3 个图层、12 个分组、30 段文字和 42 条路径。选择 `A - Daily high` 图层里的 `Coast line` 分组，可以单独调整海岸站的折线和标记。若改变代表站点的颜色，请同时更新对应柱形和共享图例。

## 在本地准备任务

以下命令均从解压后的 `illustrator-figures` 目录运行。按本机环境将 `python` 换为 `python3` 或其他 Python 3.10+ 解释器。命令中的 `../` 指向技能文件夹的上一级。使用自己的文件时，替换示例路径。每次为 `--out` 指定尚未创建的目录。

### 1. 检查依赖

```sh
python --version
python -m pip install -r requirements.txt
python scripts/prepare.py --help
```

[requirements.txt](../requirements.txt) 列出了 PDF、位图和输出验收所用的 Python 库。只重建本包内的纯矢量示例时，可以跳过安装步骤。若要使用 PPT 分组脚本，再执行 `python -m pip install lxml`。PPT 相关依赖不影响 AI 与 PNG 任务。

### 2. 重新生成示例脚本

下面的命令读取附带的 `data` 和 `groups`，将示例的 PNG 目标分辨率改为 600 dpi，保持画板尺寸与图形位置不变。

```sh
python scripts/prepare.py --drawings "examples/museum" --out "../museum_600" --dpi 600
```

默认只生成一个 `BuildFigures.jsx`。如需另存工作文件供审阅或生成可编辑 PPT，可加 `--keep-workfiles`。只要修改了图元、分组或样式，就要重新生成脚本。

在 Illustrator 中选择 **文件 → 脚本 → 其他脚本**，运行 `../museum_600/BuildFigures.jsx`。检查 `../museum_600/AI_output`。预计输出约 4016 × 1181 像素，像素取整可能产生约 1 像素的差异。

### 3. 换成实际文件

**保留矢量 PDF 的页面布局。** 假设 `../inputs/catalog.pdf` 中第 2、4、5 页需要单独处理，先清点，再生成脚本。

```sh
python scripts/intake.py "../inputs/catalog.pdf" --scan --pages 2,4-5 --out "../catalog_scan"
python scripts/intake.py "../inputs/catalog.pdf" --pages 2,4-5 --out "../catalog_work"
```

先查看 `../catalog_scan/scan.json` 中的文字、路径和图片数量。确认目标内容后运行 `../catalog_work/job/BuildFigures.jsx`。如果一页中只有局部需要保留，先提取对应对象再重排，避免将整页正文带入交付物。

**从演示稿中选页。** 先查看幻灯片文本、隐藏状态、图片和嵌入对象。若已有同一版本导出的 PDF，可以用它保留版面。

```sh
python scripts/intake.py "../inputs/panels.pptx" --scan --out "../panels_scan"
python scripts/intake.py "../inputs/panels.pptx" --reference "../inputs/panels.pdf" --pages 1 --out "../panels_work"
```

源稿和 PDF 的页数、顺序及隐藏页处理应一致。需要统一字体、图例或对象分组时，先从素材中提取真实图元，再按[版式与图元规范](../references/workflow.md)重建。

**从位图重建图表。** 按 `scan.json` 中的完整路径用 `--media` 提取对应的嵌入图片。检查可辨认的文字和图形，在 `drawing/` 中重建，再交给 `prepare.py --drawings`。`--photo` 只适用于把独立照片作为单个图像对象放入画板，无法还原图表数值。

**批量处理已有 AI。** 把嵌入了全部资源、每份仅含一块画板的工作副本放在同一个输入目录中。

```sh
python scripts/prepare.py --ai "../inputs/native" --out "../native_work" --dpi 600
```

此命令准备导入、复开与导出任务。若要改文字或样式，需先在本次生成的 JSX 副本的 `editCopy(doc,job)` 中加入已核实的修改。文件批量改名可使用 `--name-map`，图内文字保持原样。

### 4. 核验输出

以第 2 步生成的 600 dpi 任务为例，按实际输出目录执行以下命令。

```sh
python scripts/verify.py "../museum_600/AI_output" --out "../museum_qa" --dpi 600
```

脚本读取本次日志，并从 AI 的 PDF 兼容内容重新渲染带分辨率信息的 PNG。原来的 AI 和 PNG 保留在输出目录中。查看 `../museum_qa/report.json`，并逐张检查图片。

- 对照 `check.txt` 中的 `before save` 和 `reopened` 记录，检查画板、对象数量及失败项。博物馆示例预期有 2 个图层、26 条路径、4 段可编辑文字及 7 个分组。
- 查看 `missing_or_unverified`、`review_count`、`failed_attempts` 和 `pdf_fallback`。若使用备用 PDF，单独检查文字与分组。
- 对照原稿检查图片比例、字体、箭头方向、图例、单位及边界。仅针对独立照片使用 `--photo-only`。

## 可直接复用的任务描述

**组图重排**

> 请用 $illustrator-figures 将附件第 2 页的六个分图排成三列两行。保留原顺序和各自的坐标范围，对齐绘图区，统一标题、刻度、图例和线宽。只处理这一页，输出 AI 和 600 dpi PNG。

**图文版面**

> 请按样稿把四张照片和图注排成 A4 竖版，保留完整主体，图片等比缩放。每张照片与图注各自成组，标题和图注保持可编辑。导出 AI、300 dpi PNG 和分组 PPT。

**局部修改**

> 请只修改附件 AI 中名为 Labels 的图层，把两处已标出的标题改为 12 pt。先核对文字和匹配数量，其他对象保持不变。另存新版本，保留源文件。

## 常见问题

| 现象 | 处理方法 |
| --- | --- |
| 选中脚本后没反应，也没有日志 | 核对菜单入口、文件扩展名和目录写入权限。选用生成的完整 JSX 或 `examples/` 下的示例。`assets/` 中是模板。 |
| 提示缺少 `jobs.tsv` | 这是旧版脚本。用原图元和新版 `prepare.py` 重新生成单文件 JSX。 |
| 运行中断 | 查看最新 `check.txt` 中最后一条 `STEP` 或 `FAILED` 记录。`PLAN` 列出本次预期生成的图稿。 |
| 提示字体缺失 | 安装所需字体，或在任务副本的 `data` 中换成本机可用的字体 PostScript 名，再检查文字宽度和对齐。薄膜和气象使用 `ArialMT` 与 `Arial-BoldMT`，博物馆使用 `SegoeUI-Semibold`。 |
| 输出目录已存在 | 给 Python 命令换一个新输出目录。重复执行 JSX 后检查最近生成的 `AI_output_2` 等编号目录。 |
| 只有一张不可拆分的图片 | 检查源稿是否只有截图或扫描图。要编辑曲线和文字，请提供原始矢量文件或数据，按可核实的内容重建。 |
| AI 正常，PNG 缺失或尺寸异常 | 先检查 `check.txt` 中的 `PNG review`。确认 AI 已成功复开后，用相同目标 dpi 运行 `verify.py`。 |
| 出现 `CHECK_` 文件或空白页 | 保留原件，检查日志内的失败阶段、对象坐标、画板尺寸及缺失链接。修正工作副本后重新生成。 |
| 需要别人帮忙定位错误 | 提供运行步骤、出错文件名、`check.txt` 和 `report.json`。共享前检查日志里的本机路径与文件名。 |
