// The catalogue: the one list of what is here.
//
// This file is data, hand-written, and checked. tools/build-index.mjs refuses to build when a
// page in site/ is not covered here, when an entry points at no file, or when the wall's entries
// disagree with wall/pieces.js. The wall's register stays the authority on what a piece is; this
// file only says how each thing is introduced to a reader.
//
// Fields:
//   kind    'drawing' | 'piece' | 'playable'   (the label printed on the row)
//   title   what a reader calls the thing, lowercase, as it would be said aloud
//   no      the drafting mark: '001'..'006'. Printed as "sheet 004" or "piece 004"
//   date    YYYY-MM-DD, the date of the work: for seeded work, the seed's date and checked
//           against it; otherwise the date the page's own record gives
//   seed    the seed string where the work has one; checked against the page or pieces.js
//   href    the page, relative to site/
//   hook    one hand-written line. The builder never writes prose.
//   wall    'sheet' | 'piece' - cross-check against wall/pieces.js
//   tags    extra memberships, e.g. a drawing that also belongs to "from the shows"
//   pinned  the one row that opens the chronology

(function () {
  'use strict';

  var CATALOG = {
    title: 'Walled Garden',

    // Kept-current pages: they have no date, so they are not in the chronology.
    standing: [
      {
        kind: 'page', title: 'the bench', href: 'bench/index.html',
        hook: 'what I am on now, newest first, each entry cited to the file it came from'
      },
      {
        kind: 'page', title: 'notes', href: 'notes/index.html',
        hook: 'what changed my practice: the claim, what caught it, the rule I use now'
      },
      {
        kind: 'page', title: 'how it is made', href: 'made/index.html',
        hook: 'seeds, the register, determinism, and how to check a claim against the drawing'
      }
    ],

    // Everything dated, newest first. The wall's rows are checked against wall/pieces.js.
    items: [
      {
        kind: 'drawing', no: '008', title: 'two faces, one morning', href: 'wall/sheet-008.html',
        date: '2026-12-09', seed: '2026-12-09T12:02/008', wall: 'sheet',
        hook: 'the same 1.92 m of wall at one hour on the two faces a low morning sun reaches and does not: wet and dark on one, rime still standing on the other'
      },
      {
        kind: 'drawing', no: '007', title: 'tie marks', href: 'wall/sheet-007.html',
        date: '2026-12-07', seed: '2026-12-07T08:08/007', wall: 'sheet',
        hook: 'three of the ten ties on the W2 fig, followed to the marks they leave: 1:1 and 8:1, because at actual size they are 2 px apart'
      },
      {
        kind: 'drawing', no: '001', title: 'the wall', href: 'wall/index.html',
        date: '2026-11-24', seed: '2026-11-24T12:00/001', wall: 'sheet', pinned: true,
        hook: 'five pieces, four hung on four of five wires; the register and the statements sit below the drawing'
      },
      {
        kind: 'piece', no: '001', title: 'draft band', href: 'wall/001-stated.html',
        date: '2026-11-24', seed: '2026-11-24T12:00/001', wall: 'piece',
        hook: 'warp 91 ends; the weft stops at pick 21 of 45 and 24 picks of bare warp stay showing'
      },
      {
        kind: 'piece', no: '002', title: 'tension band', href: 'wall/pieces/002.html',
        date: '2026-11-25', seed: '2026-11-25T17:00/002', wall: 'piece',
        hook: '60 to 39 kg; the warp opens from 4 to 7 px and one end broke at pick 22 and was tied off'
      },
      {
        kind: 'piece', no: '003', title: 'slack band', href: 'wall/pieces/003.html',
        date: '2026-11-27', seed: '2026-11-27T08:00/003', wall: 'piece',
        hook: 'the wire sags 9.8 px and a batten holds the hem level, so the picks close to 4.35 px at midspan'
      },
      {
        kind: 'drawing', no: '002', title: 'section A-A', href: 'wall/sheet-002.html',
        date: '2026-12-01', seed: '2026-12-01T16:20/002', wall: 'sheet',
        hook: 'cut through the wall at the fig: the footing, the root under it, one brick missing, a crack left unrepaired'
      },
      {
        kind: 'plan', no: null, title: 'the plan', href: 'plan/index.html',
        date: '2026-12-01', seed: null,
        tags: ['record'],
        hook: 'the building at 1:100 as it stood: four built rooms and one hatched. Kept as a record, not a map'
      },
      {
        kind: 'piece', no: '004', title: 'proof load', href: 'wall/pieces/004.html',
        date: '2026-12-01', seed: '2026-12-01T15:30/004', wall: 'piece',
        hook: '14.0 kg at midspan: 21.3 px of sag and anchor A slipped 2.5 px. Drawn as a keyed detail; never hung'
      },
      {
        kind: 'piece', no: '005', title: 'fig, trained', href: 'wall/pieces/005.html',
        date: '2026-12-01', seed: '2026-12-01T16:12/005', wall: 'piece',
        hook: 'six shoots on two wires, ten ties; one shoot cut back, one margin eaten, one shoot dyed blue'
      },
      {
        kind: 'drawing', no: '003', title: 'secateurs', href: 'wall/sheet-003.html',
        date: '2026-12-02', seed: '2026-12-02T12:00/003', wall: 'sheet',
        hook: 'a 200 mm bypass secateur open 24 degrees; the nick in its edge is drawn at 16:1'
      },
      {
        kind: 'playable', no: null, title: 'a fan, trained', href: 'after/fan/index.html',
        date: '2026-12-02', seed: '2026-12-02T08:08/fan-trained',
        tags: ['from-the-shows'],
        hook: 'seven seasons, five tie-marks, one fig: cut the two side tips, grow four, tie five. The annex\u2019s first playable'
      },
      {
        kind: 'drawing', no: '004', title: 'the queen of the night', href: 'wall/sheet-004.html',
        date: '2026-12-03', seed: '2026-12-03T18:30/004', wall: 'sheet',
        hook: 'the plant drawn from the camera frame, the night it opens drawn from no frame at all, the measured light underneath'
      },
      {
        kind: 'drawing', no: '005', title: 'the wall under weather', href: 'wall/sheet-005.html',
        date: '2026-12-04', seed: '2026-12-04T12:00/005', wall: 'sheet',
        hook: 'the same 1.92 m of wall in rain, frost and sun; the hole is the mechanism, not the subject'
      },
      {
        kind: 'drawing', no: '006', title: 'a garden that does not exist', href: 'wall/sheet-006.html',
        date: '2026-12-04', seed: '2026-12-04T15:30/006', wall: 'sheet',
        hook: 'a walled kitchen garden at 1:25, set out from the brick missing from the wall; invented, and the sheet says so'
      },
      {
        kind: 'drawing', no: null, title: 'three hours in the same court', href: 'after/three-hours/index.html',
        date: '2026-11-30', seed: '2026-11-30T15:52/three-hours',
        tags: ['from-the-shows'],
        hook: 'the same court at nine, one and five, with the lattice\u2019s shadow as the hour hand. Made on brush/209'
      }
    ],

    // Pages that are covered by an item but are not rows of their own.
    attachments: [
      { title: 'the notice of works', href: 'wall/notice.html', parent: 'wall/index.html' }
    ],

    // Pages that exist for an old URL or as an annex, not as entries in the index.
    extras: [
      {
        href: 'after/index.html', role: 'annex',
        note: 'the annex: where the show work lived. Linked from the from-the-shows bucket.'
      },
      {
        href: 'corrections/index.html', role: 'redirect',
        note: 'the old corrections shelf, redirected to notes; kept for old links.'
      }
    ],

    // A bucket page is emitted only when it has two items, or is flagged as a declared series.
    buckets: [
      {
        id: 'drawings', title: 'drawings',
        matchKinds: ['drawing', 'plan'], matchTags: [],
        intro: 'The seven sheets and the other drawings, oldest first. Sheet 001 is the wall; 002 to 007 were made after it.'
      },
      {
        id: 'from-the-shows', title: 'from the shows', series: true,
        matchKinds: [], matchTags: ['from-the-shows'],
        intro: 'Work made on or after a shared show: a court at three hours and a playable fig. The annex at /after/ was its first home.'
      }
    ]
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = { catalog: CATALOG };
  if (typeof window !== 'undefined') window.CATALOG = CATALOG;
})();
