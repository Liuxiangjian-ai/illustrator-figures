# Illustrator Figures

[简体中文](README.md) · **English** · [Quick start](#run-an-example) · [User guide](docs/USAGE.en.md)

Turn charts from different sources into **one editable Adobe Illustrator figure**. Give a coding assistant your files and a layout brief. It prepares a single `BuildFigures.jsx`. Run it once in Illustrator to save a native `.ai` file, reopen it for checks, and export a white-background PNG at 600 dpi by default.

## Six charts from one PowerPoint slide

<table>
  <thead>
    <tr><th width="100%" align="center">Before · PowerPoint</th></tr>
  </thead>
  <tbody>
    <tr><td align="center" valign="middle"><a href="docs/images/film-before.png"><img width="100%" src="docs/images/film-before.png" alt="Six overlapping charts on a slide. The uptake chart covers parts of two bar charts, and the fonts and colors vary."></a></td></tr>
  </tbody>
</table>

<table>
  <thead>
    <tr><th width="100%" align="center">After · Illustrator</th></tr>
  </thead>
  <tbody>
    <tr><td align="center" valign="middle"><a href="docs/images/film-after.png"><img width="100%" src="docs/images/film-after.png" alt="Six aligned panels labeled a through f. Each row pairs a curve plot with a bar chart, with the same four formulation colors throughout."></a></td></tr>
  </tbody>
</table>

[Full-size original](docs/images/film-before.png) · [Full-size result](docs/images/film-after.png) · [Try the six-panel script](examples/film/BuildFigures.jsx)

> Use only the six images embedded in the slide. Pair each line chart with its bar chart. Give each formulation the same color throughout, and match the bar widths, line weights, and axis fonts.

Follow **F3** from the peak in panel **a** to the bar in **b**. The same coral color identifies F3 in all six panels. The figure has **6 layers, 42 groups, 204 paths, and 106 editable text objects**. In `Film.ai`, expand `e  Water uptake` and select `F3 uptake` to move the curve and its markers together.

The example uses simulated film measurements. The six embedded PNGs were available separately, including the areas covered on the slide. Curves reconstructed from pixels are approximate. Use the original data when exact values matter.

## Run an example

You need desktop Illustrator, a writable folder, and the listed fonts. Each example runs independently, without Python, Node.js, or a coding assistant.

1. Download and extract the repository, then copy **just one** `BuildFigures.jsx` from the table below to a writable folder. On GitHub, you can also use **Download raw file** on the script page.
2. In Illustrator, choose **File → Scripts → Other Script…** and select that file.
3. Open `AI_output/` beside the script for the AI, PNG, and `check.txt`. Subsequent runs use numbered folders such as `AI_output_2/`.

| Standalone script | Artboard | Fonts | PNG target |
| --- | --- | --- | --- |
| [Six film charts](examples/film/BuildFigures.jsx) | 510 × 516 pt | Arial Regular and Bold | 600 dpi |
| [Weather charts](examples/weather/BuildFigures.jsx) | 180 × 63 mm | Arial Regular and Bold | 600 dpi |
| [Museum route](examples/museum/BuildFigures.jsx) | 170 × 50 mm | Segoe UI Semibold | 300 dpi |

The scripts include their drawing data. The `data/`, `groups/`, and optional `styles/` folders let you change and rebuild them. The file in `assets/` is a template.

## Use your own files

Install the **whole** `illustrator-figures` folder in your assistant’s skills directory, or keep it in your project and ask the assistant to read [SKILL.md](SKILL.md). The assistant needs file access and a way to run scripts. Only the generated JSX needs to travel to Illustrator.

> Use `$illustrator-figures` to arrange the four plots on slide 2 in two rows and two columns, 170 mm wide. Match the first plot’s type and line weights. Preserve the values, axis ranges, units, and panel order. Give each panel its own layer.

| Starting material | What to expect |
| --- | --- |
| Single-artboard AI or vector PDF | Edit a copy. Check linked assets, substituted fonts, and outlined text. |
| PowerPoint or Word | Inspect slides, captions, and embedded objects. Rebuild only the requested content. |
| PNG, JPEG, TIFF, or screenshot | Keep original pixels for photos. Rebuild verifiable labels and shapes separately. |
| Multiple figures | One script can generate separate files with consistent naming and export settings. |

By default, you get an editable AI file and a white-background PNG at 600 dpi. Even when you start with a slide deck, the assistant skips the PowerPoint prompt. You can request an editable PowerPoint version grouped by panel up front or later.

The JSX can contain copies of your source files. Share it only with people who may see those files.

## More examples

### Two weather charts with one legend

[![Two weather charts with different fonts and palettes become aligned panels sharing one legend. Teal marks the coast and orange marks the inland site.](docs/images/weather-en.png)](examples/weather/preview.svg)

[Vector preview](examples/weather/preview.svg) · [Temperature source](examples/weather/source/temperature.svg) · [Rainfall source](examples/weather/source/rainfall.svg) · [Sample data](examples/weather/source/weekly.csv)

Both layouts use the same 28 simulated values. The [drawing](examples/weather/data/Weather.txt) and [group list](examples/weather/groups/Weather.txt) define 3 layers, 12 groups, 30 text objects, and 42 paths. In Illustrator, expand `A - Daily high` and select `Coast line` to edit the coastal temperature series.

**Try an edit in PowerPoint.** Open [Weather.pptx](examples/weather/Weather.pptx) and hide `Shared legend` in the Selection Pane. Both charts stay in place. The slide contains editable text and paths.

### A museum route with movable stops

![Four illustrated stops connected by arrows, from Entrance through Gallery and Shop to Exit.](examples/museum-preview.png)

Open `Museum_Route_v1.ai` and expand `Museum stops`. Change the label in `Stop 02 - Gallery` or move the group with its icon and background. The three arrows have separate groups in `Route arrows`.

## Rebuild and verify locally

Run the command below from the repository root with Python 3.10 or later. It packages the [drawing](examples/film/data/Film.txt), [groups](examples/film/groups/Film.txt), and [styles](examples/film/styles/Film.json) into one script. Use a new output directory each time.

```sh
python scripts/prepare.py --drawings examples/film --out ../film_job --dpi 600
```

Run `../film_job/BuildFigures.jsx` in Illustrator. Then check the reopen log and render a PNG with DPI metadata from the PDF-compatible AI.

```sh
python -m pip install -r requirements.txt
python scripts/verify.py ../film_job/AI_output --out ../film_qa --dpi 600
```

Review `../film_qa/report.json` and inspect the image for cropping, missing labels, and color changes.

[Input formats and troubleshooting](docs/USAGE.en.md) · [Assistant instructions in Chinese](SKILL.md) · [Drawing format in Chinese](references/workflow.md)
