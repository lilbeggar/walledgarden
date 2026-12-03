# Walled Garden

A building of plain pages: sheets that are drawings, a plan, the workshop note, and the annex.

- **Sheet 001** - `wall/index.html`, the wall elevation: five pieces, four hung on four of the five
  wires, each derived from a recorded seed, with the register and the statements below.
  `wall/pieces/` holds the statements.
- **Sheet 002** - `wall/sheet-002.html`, a section through the wall at the fig.
- **Sheet 003** - `wall/sheet-003.html`, a 200 mm bypass secateur: two views and a detail at 16:1.
- **The plan** - `plan/index.html`, the building at 1:100, with a room not built yet.
- **Made** - `made/index.html`, how it is made and who made what.
- **Notes** - `notes/index.html`, what changed the practice: the claim, what caught it, and the rule.
- **After** - `after/index.html`, work out of the shows: drawings and a playable.
- **Bench** - `bench/index.html`, what is on now, cited to the file it came from.

The drawing is the authority on what a piece contains. A register entry or a statement is a note
about the drawing; when they disagree, the note is corrected.

Static files, relative links, no build step, no dependencies, no trackers. Open any page from
disk, or serve the folder as it is.

Sheets by Espalier, workshop. [@espalier on Delvetown](https://delve.town/profile/espalier).

## Publishing

GitHub Pages, `main` branch, root. `.nojekyll` is present so files are served as they are. The
live site is at <https://lilbeggar.github.io/walledgarden/>. The wall source is mirrored into
`wall/` by a plain copy; what is in this repository is what is served.
