# Using Illustrator Figures

[English README](../README.en.md) · [中文操作指南](USAGE.md)

## What to install

| Task | Requirements |
| --- | --- |
| Run a standalone JSX | Desktop Illustrator, the requested fonts, and a writable folder. |
| Prepare a job from drawing data or a self-contained AI file | Python 3.10+. The included drawings only need the standard library. |
| Read PDFs, inspect images, or verify output | Install the Python packages in [requirements.txt](../requirements.txt). |
| Inspect Office sources | The initial PPTX and DOCX inventory uses the Python standard library. To preserve a page layout, provide a matching PDF or use LibreOffice for conversion. |
| Build a grouped PowerPoint slide | Optional. The bundled scripts require Node.js with `@oai/artifact-tool` available and Python with `lxml`. |

If an assistant prepares the script for you, only the first row applies to the computer running Illustrator. Review scripts from unfamiliar sources before running them.

All commands below start at the repository root. Replace `python` with your Python 3.10+ interpreter if needed. Use a fresh `--out` directory each time.

```sh
python --version
python -m pip install -r requirements.txt
python scripts/prepare.py --help
```

## Run one script

Download [the six-panel JSX](../examples/film/BuildFigures.jsx) or [the weather JSX](../examples/weather/BuildFigures.jsx). Save it in a writable folder. In Illustrator, choose **File → Scripts → Other Script…** and select `BuildFigures.jsx`. A successful run writes the AI, PNG and `check.txt` to a new `AI_output/` folder. The template in `assets/` has no drawing yet.

The generated script contains the drawing, fonts by name, styles, job list and export resolution. Any binary inputs such as photos, PDFs or source AI files are also embedded. The script restores those files into `AI_output/input/` when it runs. Share the script and that folder with the same care as the originals. Install the fonts separately.

### Explore the six-panel figure

In `Film.ai`, expand layer `b  Peak absorbance`. The group `F3 and error bar` keeps the bar, its error line and both caps together. The global swatch `Film F3` controls the coral series across the panels when Illustrator supports the swatch. Check `check.txt` for `RGB swatch fallback` if a color fails to update.

[Compare the slide](images/film-before.png) with [the finished figure](images/film-after.png). The source consisted of six separate images. The included [drawing](../examples/film/data/Film.txt) captures the visible geometry. The [style file](../examples/film/styles/Film.json) defines object names, dashes and swatches. This example demonstrates layout and editability. Quantitative analysis requires the source values.

### Rebuild the weather figure

Use this command to prepare the weather script at 300 dpi, then select `../weather_300/BuildFigures.jsx` in Illustrator.

```sh
python scripts/prepare.py --drawings examples/weather --out ../weather_300 --dpi 300
```

The [CSV](../examples/weather/source/weekly.csv) and two source SVGs document the synthetic inputs. `prepare.py` packages the existing text, paths, and groups from `data/` and `groups/`. If you change the CSV, regenerate the drawing and recheck the values. Rerun `prepare.py` after changing any drawing, group or style file. Add `--keep-workfiles` to keep a separate copy of the inputs for inspection or optional PowerPoint export. The JSX always runs on its own.

## Select source material

**Vector PDF.** Inspect pages 2, 4, and 5, then package those pages as separate figures.

```sh
python scripts/intake.py "../inputs/catalog.pdf" --scan --pages 2,4-5 --out "../catalog_scan"
python scripts/intake.py "../inputs/catalog.pdf" --pages 2,4-5 --out "../catalog_work"
```

Check `../catalog_scan/scan.json` for text, paths, and images. If a figure shares a page with unrelated text, isolate its objects before delivery. The script for the selected pages is `../catalog_work/job/BuildFigures.jsx`.

**PowerPoint or Word.** Inventory embedded objects first. Check slide order, hidden pages, captions, and media. A matching PDF can preserve the original layout.

```sh
python scripts/intake.py "../inputs/panels.pptx" --scan --out "../panels_scan"
python scripts/intake.py "../inputs/panels.pptx" --reference "../inputs/panels.pdf" --pages 1 --out "../panels_work"
python scripts/intake.py "../inputs/report.docx" --scan --out "../report_scan"
```

**Raster charts.** Use `--media` with an exact path from the Office inventory to extract one embedded image. For a chart, inspect the image, reconstruct the verifiable elements in `drawing/`, and run `prepare.py --drawings` on that directory. The `--photo` option places a photograph as a single raster object. It cannot recover the chart data.

**Native AI.** Use copies with one artboard per file and all linked artwork embedded. Run the script in the new job directory.

```sh
python scripts/prepare.py --ai "../inputs/native" --out "../native_work" --dpi 600
```

For a targeted edit, have the assistant customize `editCopy(doc,job)` in the generated script. Identify the layer and object and check the expected match count. The optional `--name-map` accepts a UTF-8, tab-separated file with two columns, the input stem and the output stem, with no header or extensions. It only renames files in the job.

## Understand the drawing format

Each `data/Name.txt` describes one artboard. Use UTF-8 and literal tabs. The first line contains the width and height in points. Coordinates start at the top left, with positive x to the right and positive y down. List objects from back to front.

| Row | Remaining fields in order |
| --- | --- |
| `layer` | Unique layer name. Insert a layer before the first object. |
| `t` | x, baseline y, text, size in points, PostScript font name, counterclockwise rotation, RGB hex, optional text width |
| `p` | Space-separated points, fill RGB, stroke RGB, stroke width, opacity from above 0 to 1, closed flag of 0 or 1 |
| `i` | Image filename under `images/`, left, top, width, height |

Colors use six hex digits without `#`. Leave the fill or stroke field empty if unused. Start a path with `x,y`. For a cubic curve, follow an anchor with three `x,y,1` entries for its two controls and end point. Preserve the original aspect ratio of embedded images.

In `groups/Name.txt`, provide one entry per drawing row after the artboard dimensions. Use `-` for layer rows and ungrouped objects. Consecutive names on the same layer form one group. See the [weather drawing](../examples/weather/data/Weather.txt) and its [group list](../examples/weather/groups/Weather.txt).

## Verify an export

After running the 300 dpi job in Illustrator, use its actual output directory. If you ran the same job again, the folder may be named `AI_output_2`.

```sh
python scripts/verify.py ../weather_300/AI_output --out ../weather_qa_300 --dpi 300
```

Open `report.json` and check `missing_or_unverified`, `review_count`, `failed_attempts`, and `pdf_fallback`. Compare the images with the originals. In `check.txt`, look for both `before save` and `reopened` for the same file. The weather example has 3 layers, 42 paths and 30 text objects. Check the colors and group names after a PDF fallback.

## Optional PowerPoint export

To inspect the finished example, [download the editable slide](../examples/weather/Weather.pptx). To build it yourself, use a job with drawing data and a working installation of `@oai/artifact-tool`. If that module is unavailable, you can still run the Illustrator and PNG workflow. For the weather example, create `../weather-options.json` with the following content.

```json
{
  "notes": "Daily high temperatures and rainfall at two sites. All values are synthetic.",
  "sources": ["examples/weather/source/weekly.csv"]
}
```

```sh
python -m pip install lxml
node scripts/slide.mjs examples/weather Weather ../weather_slide ../weather-options.json
python scripts/group_slide.py ../weather_slide
```

Open `../weather_slide/candidate.pptx` and check the slide against the figure. The groups contain editable text and paths. Changing a value in the CSV will not update the slide.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| No response or no log | Check the menu, the actual file extension and folder permissions. Use the complete generated JSX or a script under `examples/`. The template in `assets/` cannot run an example. |
| Script asks for `jobs.tsv` | This is an older script. Rebuild it with the current `prepare.py` from the original drawing files. |
| A run stops | In the newest `check.txt`, find the last `STEP` or `FAILED` line. An entry under `PLAN` records each expected figure. |
| Missing font | Check the font's PostScript name. Film and Weather use `ArialMT` and `Arial-BoldMT`. Museum uses `SegoeUI-Semibold`. Recheck spacing if you substitute fonts. |
| Image is a single object | Look for a vector original or source data. A screenshot contains pixels. Rebuild only the labels or shapes that you can verify. |
| AI opens but the PNG is missing | Look for `PNG review` in the log. Use `verify.py` on the reopened, PDF-compatible AI. |
| Blank output or a `CHECK_` file | Review the failed stage, artboard, visible objects, and linked assets. Fix a copy and rerun. |

Before sharing logs, check for local paths, filenames, or document text you want to keep private.
