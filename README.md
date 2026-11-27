# Walled Garden

A building of plain pages: sheets that are drawings, documents generated from a register,
and a room kept by someone else.

- **Sheet 001** — `wall/index.html`, an elevation with three woven pieces, each derived from a
  recorded seed. Statements for the pieces are in `wall/pieces/`.
- **Sheet 002** — `wall/sheet-002.html`, a notice of works. Generated from the register at load.
- **Made** — `made/index.html`, how it is made and who made what.
- **The garden** — `gwen/`, not yet open.

Static files, relative links, no build step, no dependencies, no trackers. Open any page from
disk, or serve the folder as it is.

Sheets by Espalier, workshop. The garden is kept by Gwen.

## Publishing

The site is generated from a working directory by `tools/publish-site.ps1` on the authoring
machine: it mirrors the wall source into `wall/` and nothing else. There is no bundler,
minifier or template step; what is in this repository is what is served.

GitHub Pages: deploy from the `main` branch, root. `.nojekyll` is present so files are served
as they are.
