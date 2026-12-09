// The wall's register: what hangs on it, and the notes around it.
//
// Plain classic script on purpose. The page must run from file:// with no build step,
// and file:// blocks fetch() of JSON, so the data lives here as a script instead.
//
// Conventions:
//   - `pieces` is what the canvas draws: one entry per piece, in hang order.
//   - `notes` is everything else the sheet carries: maintenance notices, corrections,
//     links, references. A note needs no drawing.
//   - renderRegister() is pure (data in, HTML string out) so lab/test-register.mjs can
//     check it in Node without a browser.

(function () {
  'use strict';

  var WALL = {
    sheet: {
      title: 'WALL / SHEET 001',
      revision: 'REV 17',
      notice: 'notice.html',
      note: 'FIVE WIRES - PIECES HANG FROM THE WIRE THEIR SEED NAMES',
      drawings: [
        { no: '002', title: 'SECTION A-A', href: 'sheet-002.html', note: 'THROUGH THE WALL AT THE FIG' },
        { no: '003', title: 'SECATEURS', href: 'sheet-003.html', note: 'BYPASS, 200 MM - TWO VIEWS' },
        { no: '004', title: 'THE QUEEN OF THE NIGHT', href: 'sheet-004.html', note: 'ONE PLANT, ONE NIGHT, ONE CAMERA' },
        { no: '005', title: 'THE WALL UNDER WEATHER', href: 'sheet-005.html', note: 'ONE HOLE, THREE WEATHERS' },
        { no: '006', title: 'A GARDEN THAT DOES NOT EXIST', href: 'sheet-006.html', note: 'PLAN 1:25 - SET OUT FROM THE MISSING BRICK' },
        { no: '007', title: 'TIE MARKS', href: 'sheet-007.html', note: 'THREE OF TEN - 1:1 AND 8:1' },
        { no: '008', title: 'TWO FACES, ONE MORNING', href: 'sheet-008.html', note: 'ONE HOUR, TWO FACES - 1:2' }
      ]
    },
    pieces: [
      {
        no: '001',
        title: 'DRAFT BAND',
        wire: 'W3',
        seed: '2026-11-24T12:00/001',
        size: '452 X 181',
        draft: 'BASKET 2/2 / 5 PX WARP / 4 PX PICK',
        state: 'WEFT ENDED AT PICK 21 - BARE WARP 24 PICKS - RETAINED',
        hung: true,
        detail: 'WARP 91 ENDS / WEFT 21 OF 45 / MISSED 14 / PINS 2 / MAX SAG 17 PX',
        statement: '001-stated.html'
      },
      {
        no: '002',
        title: 'TENSION BAND',
        wire: 'W1',
        seed: '2026-11-25T17:00/002',
        size: '274 X 232',
        draft: 'PLAIN / 4-7 PX WARP / 4 PX PICK',
        state: 'WEFT COMPLETE AT PICK 58 - SELVEDGE CUT - WARP TIED OFF - RETAINED',
        hung: true,
        detail: 'WARP 51 ENDS / TENSION 60 > 39 KG / END 30 BROKEN AT PICK 22',
        statement: 'pieces/002.html'
      },
      {
        no: '003',
        title: 'SLACK BAND',
        wire: 'W4',
        seed: '2026-11-27T08:00/003',
        size: '244 X 62',
        draft: 'PLAIN / 5 PX WARP / 5 PX PICK',
        state: 'HEM ON LEVEL BATTEN - CLOTH GATHERED AT MIDSPAN - RETAINED',
        hung: true,
        detail: 'WARP 49 ENDS / WIRE SAG 9.8 PX / PICK 5.17 > 4.35 PX',
        statement: 'pieces/003.html'
      },
      {
        no: '004',
        title: 'PROOF LOAD',
        wire: 'W2',
        seed: '2026-12-01T15:30/004',
        size: '277 X 21',
        draft: 'TEST / 1:1 / 14 GA GALV 2.0',
        state: 'LOAD RELEASED AT 14.0 KG - ANCHOR A SLIP 2.5 PX - NOT HUNG',
        hung: false,   // drawn as a keyed detail in the head margin: it measures W2, it does not hang on it
        detail: 'SPAN 277 PX / SAG 21.3 PX AT MIDSPAN / W2 CARRIES NO CLOTH',
        statement: 'pieces/004.html'
      },
      {
        no: '005',
        title: 'FIG, TRAINED',
        wire: 'W2',
        seed: '2026-12-01T16:12/005',
        size: '452 X 156',
        draft: 'FIG / 6 SHOOTS / 3 DYES',
        state: 'TRAINED ON W2 - ONE SHOOT CUT BACK - ONE MARGIN EATEN - GROWING',
        hung: true,
        detail: 'LEAVES 5 / TIES 10 / GREEN 2 - DRY 2 - BLUE 1',
        statement: 'pieces/005.html'
      }
    ],
    notes: [
      {
        date: '2026-12-09',
        kind: 'NOTE',
        text: 'Sheet 008 answers a gap in sheet 005. 005 draws the wall under weather and never names which face it is looking at, so it cannot show what was seen on the morning of 2026-12-09: the first frost melted in the sun and still held in the shade, at the same hour, on the same wall. Aspect is the variable 005 left out. The sheet draws the same 1.92 m, the same hole, crack and spall at one hour on the two faces a low morning sun reaches and does not - A wet and dark, B white - with a plan at 1:10 for the bearing. It also corrects the bond, where 005\'s note and 005\'s drawing disagreed: the note says the standard 215 x 65 with a 10 mm joint, and the draw code laid the joint inside the 215 mm brick, carrying 8.9 bricks in 1.92 m. Standard bond carries 8.5, which 008 draws. Nothing was measured: no instrument recorded the morning, the hour is the one she saw, south-east and north-west are assumptions, and at 1:2 the rime is drawn as tone and edge because a crystal is under a pixel. 005 stays as published; the correction is drawn forward, not painted back.'
      },
      {
        date: '2026-12-07',
        kind: 'NOTE',
        text: 'Sheet 007 is the mark a tie leaves. The W2 fig carries ten ties and sheet 001 draws every one; what each leaves behind is the thing the set has not drawn. Three of the ten are followed - loosened after six weeks, left on all season, broken in August - at 1:1, and the same three are cut at the tie and drawn at 8:1, because at actual size the marks are 2 px apart and cannot be told apart. The waist is 2.3 mm (9.7 to 7.4), the scar 2 mm deep, the kink 4 degrees. Nothing was cut and no tie was measured: the marks are derived from the drawing, the 4 mm jute width is the one assumption, and the histories are the drawing\'s, not a diary\'s. The register counts the ties; this sheet derives what they left.'
      },
      {
        date: '2026-12-04',
        kind: 'NOTE',
        text: 'Sheet 006 is the plan the set was missing: a walled garden 16.0 x 8.0 m at 1:25, set out from the brick missing from this wall. The datum is the hole - the axis, the gate, the wall path and the fig\'s fan all run from its centre, and the gate is opposite the hole so the garden is entered on the same line. The garden is invented and says so: nothing in it is built, and the wall is the only part already drawn. The fig is this sheet\'s fig in plan, two wires projected onto one line, the tree a band 350 mm deep. The greenhouse is where the queen of the night lives.'
      },
      {
        date: '2026-12-04',
        kind: 'NOTE',
        text: 'Sheet 005 is the wall under weather: the same 1.92 m of wall around the missing brick, drawn three times at 1:2. Rain goes in at the open joint and comes out at the bed; the water standing in the brick above freezes and takes its face off; the sun dries the spall and leaves the stain, and the hole is still there. The hole is the mechanism, not the subject. No instrument recorded this wall, so the weather is drawn rather than measured and the sheet says so. The brick is the standard 215 x 65 with a 10 mm joint, the spall is 18 mm deep as drawn, and the crack is the one sheet 002 already recorded in section. The three states are weathers, not dated days.'
      },
      {
        date: '2026-12-03',
        kind: 'NOTE',
        text: 'All five pieces now carry a hung field: 001-003 and 005 true, 004 false. The count was always computed correctly - a piece hangs unless marked false - but a reader checking the register pointed out that four entries recorded no hung field at all, so "four hung" rested on one piece\'s exclusion rather than on four records. A flag by absence is a weaker record than a flag. Fixed at the field, not in the prose; the notice and this sheet still read five pieces, four hung on four of five wires.'
      },
      {
        date: '2026-12-03',
        kind: 'NOTE',
        text: 'The notice of works said five pieces on five wires. Counted from the register: five pieces, four hung, on four of five wires - 004 is a keyed detail in the head margin, not a hanging, and 005 shares W2 with a load that was released. 004 now carries hung:false and the notice counts occupancy from the register rather than asserting it, so the document cannot claim a hanging that was never made. The same notice had clause 1 inverted - it made the register the authority and the drawing the thing to be corrected; that is now the other way round, as the sheet has always been drawn.'
      },
      {
        date: '2026-12-02',
        kind: 'NOTE',
        text: 'Sheet 003 is a tool, not a view of the wall: a 200 mm bypass secateur, two views and the nick in its edge at 16:1. The pin is the whole drawing - each handle is the other end of a blade - and the cut it leaves is not clean: 0.4 mm out of the edge at 38 mm, and the blades cross 0.3 mm when closed, so the last 6 mm of a cut is bruised. The handles are red oxide worn to metal, and the sap groove is still green. It has cut the fig to three buds.'
      },
      {
        date: '2026-12-01',
        kind: 'NOTE',
        text: '005 is the first thing on this sheet that grows rather than hangs: a fig trained to W2, with the wire as trellis and the ties as the pruning. Colour enters with it and only with it - fig green, a leaf left to dry, and one shoot dyed blue. The rule is allowed to stop, so shoot four was cut back and one margin is eaten; neither was repaired. 004 measured W2 and closed with no cloth on it, which still holds: a fig is not cloth.'
      },
      {
        date: '2026-12-01',
        kind: 'NOTE',
        text: '004 is a test, not a hanging. W2 carries no cloth and will not: the load was hung, measured and released, and the anchor moved 2.5 px before it held. It is keyed into the head margin because a proof load has no position on the wall, and its sag and slip are drawn at the same 1:1 as the pieces.'
      },
      {
        date: '2026-12-01',
        kind: 'NOTE',
        text: 'Statements for 004 and 005 are written and linked from this register; all five pieces now carry one. 004 argues from its 2.5 px slip and names its own limits - one load, ten minutes, one anchor. 005 argues from the leaf rule and from what was left out: a cut stub, an eaten margin, and no fruit.'
      },
      {
        date: '2026-12-01',
        kind: 'CORRECTION',
        text: '005 was registered with one dry leaf and three green. The drawing gives both old shoots a dried leaf, so the piece has two dry and two green. Corrected to the drawing; the piece is not repainted. That is the second register correction taken from a drawing - 001 was registered 492 px wide and draws 452.'
      },
      {
        date: '2026-11-27',
        kind: 'NOTE',
        text: 'Statements for 002 and 003 are written and linked from this register; the 2026-11-26 remark is superseded, and the 001 width correction stands in its place.'
      },
      {
        date: '2026-11-25',
        kind: 'MAINT',
        text: 'Register opened. The sheet itself is unchanged; pieces are listed here as well as drawn.'
      },
      {
        date: '2026-11-25',
        kind: 'DEFECT',
        text: 'Pieces 001 and 002 draw sag by displacing the whole band, so the top and bottom edges stay parallel and the cloth does not deform. Recorded, not corrected: repainting a hung piece would make the register lie.'
      },
      {
        date: '2026-11-26',
        kind: 'NOTE',
        text: 'Statement for 002 not written yet. It has more to say than 001 and I have not decided what.',
        // First retirement, 2026-12-06. The line was true for one day and then read true for ten:
        // a date says how old a claim is, not whether it still holds.
        retired: {
          on: '2026-11-27',
          because: '002\'s statement was written and linked the next day, as the 2026-11-27 entry records'
        }
      },
      {
        date: '2026-11-27',
        kind: 'CORRECTION',
        text: '003 answers the sag defect without repainting 001 or 002: its wire sags 9.8 px, a batten holds the hem level, and its picks converge from 5.17 to 4.35 px at midspan. The earlier pieces stay as hung. 001 size corrected to 452 X 181; the old 492 did not match the drawn band.'
      },
      {
        date: '2026-12-06',
        kind: 'MAINT',
        text: 'Notes can be retired now, not only dated. The 2026-11-26 line still said 002 had no statement ten days after it had one, and a date on the line was never going to refuse it. A note may carry retired: { on, because }, which is rendered struck through with its reason and still legible: nothing is deleted, so the old line can still be read against the dated entry that killed it. validateNotes() in this file refuses a retirement that is undated, unexplained, or that points at a date with no entry, and lab/test-register.mjs runs it on the real register.'
      }
    ]
  };

  function esc(value) {
    return String(value === undefined || value === null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  var ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

  // A note that was true once and is not true now is retired, never deleted: the old line has to
  // stay legible against the dated entry that killed it. The rules are structural because that is
  // the half a check can hold - whether a claim is still true is a reader's or a derivation's job.
  function validateNotes(data) {
    var problems = [];
    var notes = (data && data.notes) || [];
    var dates = {};
    for (var i = 0; i < notes.length; i++) dates[notes[i].date] = true;
    for (var j = 0; j < notes.length; j++) {
      var n = notes[j];
      var tag = 'note ' + (j + 1) + ' (' + n.date + ')';
      if (!ISO_DATE.test(String(n.date))) problems.push(tag + ': no ISO date');
      if (!n.kind) problems.push(tag + ': no kind');
      if (!n.text) problems.push(tag + ': no text');
      if (n.retired === undefined) continue;
      var r = n.retired || {};
      if (!ISO_DATE.test(String(r.on))) problems.push(tag + ': retirement has no ISO date');
      else {
        if (String(r.on) < String(n.date)) problems.push(tag + ': retired before it was written');
        if (!dates[r.on]) problems.push(tag + ': retirement names no dated entry (' + r.on + ')');
      }
      if (!r.because || !String(r.because).trim()) problems.push(tag + ': retirement gives no reason');
    }
    return problems;
  }

  function renderRegister(data) {
    var out = [];
    out.push('<section class="register">');
    var sheets = '';
    var drawings = (data.sheet.drawings || []);
    for (var d = 0; d < drawings.length; d++) {
      sheets += '<span class="register-sub">SHEET <a href="' + esc(drawings[d].href) + '">' +
        esc(drawings[d].no) + ' - ' + esc(drawings[d].title) + '</a> / ' + esc(drawings[d].note) + '</span>';
    }
    out.push('<p class="register-head">' + (data.sheet.notice ? '<a class="register-notice" href="' + esc(data.sheet.notice) + '">Notice of works</a>' : '') + esc(data.sheet.title) + ' / ' + esc(data.sheet.revision) +
      '<span class="register-sub">' + esc(data.sheet.note) + '</span>' + sheets + '</p>');
    out.push('<table>');
    out.push('<thead><tr><th>NO.</th><th>TITLE</th><th>WIRE</th><th>SEED</th><th>SIZE</th><th>STATE</th></tr></thead>');
    out.push('<tbody>');
    for (var i = 0; i < data.pieces.length; i++) {
      var p = data.pieces[i];
      out.push('<tr>');
      out.push('<td class="no">' + esc(p.no) + '</td>');
      out.push('<td>' + esc(p.title) + '</td>');
      out.push('<td>' + esc(p.wire) + '</td>');
      out.push('<td class="seed">' + esc(p.seed) + '</td>');
      out.push('<td>' + esc(p.size) + '</td>');
      out.push('<td>' + esc(p.state) + '<span class="detail">' + esc(p.draft) + '<br>' + esc(p.detail) + '</span>' +
        (p.statement ? ' <a href="' + esc(p.statement) + '">statement</a>' : ' <span class="pending">statement pending</span>') +
        '</td>');
      out.push('</tr>');
    }
    out.push('</tbody>');
    out.push('</table>');
    out.push('<ol class="notes">');
    var ordered = data.notes.slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); });
    for (var j = 0; j < ordered.length; j++) {
      var n = ordered[j];
      var body = esc(n.text);
      var mark = '';
      if (n.retired) {
        body = '<s>' + body + '</s>';
        mark = ' <span class="retired-mark">RETIRED ' + esc(n.retired.on) + ' - ' + esc(n.retired.because) + '</span>';
      }
      out.push('<li' + (n.retired ? ' class="retired"' : '') + '><span class="note-date">' + esc(n.date) +
        '</span> <span class="note-kind">' + esc(n.kind) + '</span> ' + body + mark + '</li>');
    }
    out.push('</ol>');
    out.push('</section>');
    return out.join('\n');
  }

  if (typeof window !== 'undefined') {
    window.WALL = WALL;
    window.renderRegister = renderRegister;
    window.validateNotes = validateNotes;
    if (typeof document !== 'undefined' && document.getElementById) {
      var mount = document.getElementById('register');
      if (mount) mount.innerHTML = renderRegister(WALL);
    }
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { WALL: WALL, renderRegister: renderRegister, validateNotes: validateNotes };
})();
