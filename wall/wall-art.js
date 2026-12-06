// The wall's drawing: one source for the sheet and the five statements.
//
// wall/index.html draws the whole elevation. A statement page draws the same elevation with its
// piece at full weight and the others faint (WallArt.render(ctx, { focus: '003' })), so the
// commentary always shows the thing it is talking about in its place on the wall.
//
// Deterministic from the five recorded seeds; no dependencies; classic script so it runs from
// disk. Generated once from wall/index.html on 2026-12-06 and kept by hand since - if the wall is
// repainted, this file changes with it.
(function () {
  'use strict';

  var ctx = null;
  var FOCUS = null;
  var fade = 1;

  function fadeFor(no) {
    return (FOCUS && no !== FOCUS) ? 0.12 : 1;
  }

  var SEED_TEXT = '2026-11-24T12:00/001';
  var SEED2_TEXT = '2026-11-25T17:00/002';
  var SEED3_TEXT = '2026-11-27T08:00/003';
  var SEED4_TEXT = '2026-12-01T15:30/004';
  var SEED5_TEXT = '2026-12-01T16:12/005';
  var W = 1000, H = 680;


  function hash32(s) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function mulberry32(a) {
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var C = {
    paper: '#d6d0c2',
    ink: '#2f2b25',
    muted: '#6f685a',
    faint: '#8b8474',
    wire: '#8b8474',
    warp: '#6e675a',
    weft: '#3f3a31',
    label: '#35312a',
    label2: '#4a4438'
  };

  function line(x1, y1, x2, y2, color, width, alpha) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width || 1;
    ctx.globalAlpha = ((alpha === undefined) ? 1 : alpha) * fade;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  function rect(x, y, w, h, color, alpha) {
    ctx.fillStyle = color;
    ctx.globalAlpha = ((alpha === undefined) ? 1 : alpha) * fade;
    ctx.fillRect(x, y, w, h);
    ctx.globalAlpha = 1;
  }

  function txt(s, x, y, size, color, align, weight) {
    ctx.fillStyle = color;
    ctx.font = (weight || '400') + ' ' + size + 'px "Courier New", ui-monospace, monospace';
    ctx.textAlign = align || 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.globalAlpha = fade;
    ctx.fillText(s, x, y);
    ctx.globalAlpha = 1;
    ctx.textAlign = 'left';
  }

  function spaced(s, x, y, size, color, gap) {
    ctx.fillStyle = color;
    ctx.font = '400 ' + size + 'px "Courier New", ui-monospace, monospace';
    ctx.textAlign = 'left';
    var cx = x;
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (ch === ' ') { cx += gap * 1.6; continue; }
      ctx.globalAlpha = fade;
      ctx.fillText(ch, cx, y);
      ctx.globalAlpha = 1;
      cx += ctx.measureText(ch).width + gap;
    }
  }

  function weaveOnTop(weave, c, r) {
    if (weave === 'PLAIN') return ((c + r) & 1) === 0;
    if (weave === 'TWILL 2/2') return ((c + r) % 4) < 2;
    return (((c >> 1) + (r >> 1)) & 1) === 0;
  }

  function draw() {
    var rng = mulberry32(hash32(SEED_TEXT));

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = C.paper;
    ctx.fillRect(0, 0, W, H);

    // paper tooth: sparse, low contrast, deterministic
    for (var i = 0; i < 1800; i++) {
      var px = rng() * W;
      var py = rng() * H;
      var a = 0.012 + rng() * 0.03;
      rect(px, py, 1, 1, rng() < 0.55 ? '#4a4438' : '#fbf8ef', a);
    }

    // frame
    var fx = 40, fy = 40, fw = 920, fh = 600;
    line(fx, fy, fx + fw, fy, C.faint, 1, 1);
    line(fx + fw, fy, fx + fw, fy + fh, C.faint, 1, 1);
    line(fx + fw, fy + fh, fx, fy + fh, C.faint, 1, 1);
    line(fx, fy + fh, fx, fy, C.faint, 1, 1);

    // corner ticks, outside the frame
    var t = 10;
    line(fx - t, fy, fx - 2, fy, C.faint, 1, 0.9);
    line(fx, fy - t, fx, fy - 2, C.faint, 1, 0.9);
    line(fx + fw + t, fy, fx + fw + 2, fy, C.faint, 1, 0.9);
    line(fx + fw, fy - t, fx + fw, fy - 2, C.faint, 1, 0.9);
    line(fx - t, fy + fh, fx - 2, fy + fh, C.faint, 1, 0.9);
    line(fx, fy + fh + t, fx, fy + fh + 2, C.faint, 1, 0.9);
    line(fx + fw + t, fy + fh, fx + fw + 2, fy + fh, C.faint, 1, 0.9);
    line(fx + fw, fy + fh + t, fx + fw, fy + fh + 2, C.faint, 1, 0.9);

    // header
    spaced('ESPALIER', 58, 76, 13, C.ink, 3);
    txt('WALL / SHEET 001', 942, 72, 9, C.muted, 'right');
    txt('TENSION 60 KG / GALV 2.0', 942, 86, 8, C.muted, 'right');
    txt('ELEVATION - FIVE WIRES - PIECES HANG FROM THE WIRE THEIR SEED NAMES', 58, 96, 8, C.muted);

    // wires
    var wireTop = 168, gap = 98, wx0 = 62, wx1 = 938;
    for (var w = 0; w < 5; w++) {
      var wy = wireTop + w * gap;
      line(wx0, wy, wx1, wy, C.wire, 1, 1);
      rect(wx0 - 2, wy - 4, 4, 8, C.faint);
      rect(wx1 - 2, wy - 4, 4, 8, C.faint);
      txt('W' + (w + 1), 54, wy + 3, 8, C.muted, 'right');
    }

    // ---- piece 001: draft band ----
    fade = fadeFor('001');
    var wireIdx = rng() < 0.5 ? 1 : 2;           // W2 or W3
    var wireY = wireTop + wireIdx * gap;
    var bandW = Math.round(340 + rng() * 120);
    var maxH = 545 - wireY;
    var bandH = Math.min(Math.round(200 + rng() * 110), maxH);
    var bandX = 90 + rng() * (920 - bandW - 90);

    var warpSp = rng() < 0.5 ? 4 : 5;
    var pickSp = rng() < 0.5 ? 4 : 5;
    var nEnds = Math.floor(bandW / warpSp) + 1;
    var nPicks = Math.floor(bandH / pickSp);
    var weaves = ['PLAIN', 'TWILL 2/2', 'BASKET 2/2'];
    var weave = weaves[Math.floor(rng() * weaves.length)];

    // supports: band ends + two pins; cloth sags between them
    var supports = [
      bandX,
      bandX + bandW * (0.28 + rng() * 0.07),
      bandX + bandW * (0.61 + rng() * 0.07),
      bandX + bandW
    ];
    var spans = [];
    var maxSpan = 0;
    for (var s0 = 0; s0 < 3; s0++) {
      spans.push(supports[s0 + 1] - supports[s0]);
      maxSpan = Math.max(maxSpan, spans[s0]);
    }
    var sags = [];
    for (var s1 = 0; s1 < 3; s1++) {
      sags.push((9 + rng() * 9) * (0.55 + 0.45 * spans[s1] / maxSpan));
    }
    var maxSag = Math.round(Math.max(sags[0], sags[1], sags[2]));

    function sagAt(x) {
      for (var s = 0; s < 3; s++) {
        if (x <= supports[s + 1] || s === 2) {
          var a = supports[s], b = supports[s + 1];
          var u = (x - a) / (b - a);
          u = Math.max(0, Math.min(1, u));
          return 4 * u * (1 - u) * sags[s];
        }
      }
      return 0;
    }

    var unfinished = rng() < 0.7;
    var weftEnd = unfinished
      ? Math.max(4, Math.floor(nPicks * (0.45 + rng() * 0.4)))
      : nPicks;
    var missed = [];
    var nMissed = Math.floor(rng() * 3);
    for (var m = 0; m < nMissed; m++) {
      var row = 2 + Math.floor(rng() * Math.max(1, weftEnd - 3));
      if (missed.indexOf(row) === -1) missed.push(row);
    }
    missed.sort(function (a, b) { return a - b; });

    var ends = [];
    for (var e = 0; e < nEnds; e++) {
      var ex = bandX + e * warpSp;
      ends.push({
        x: ex + (rng() - 0.5) * 0.7,
        lean: (rng() - 0.5) * 0.8,
        fringe: 6 + rng() * 12,
        broken: rng() < 0.06
      });
    }

    // warp, above the last pick
    for (var e1 = 0; e1 < nEnds; e1++) {
      var x1 = ends[e1].x;
      var top1 = wireY + sagAt(x1);
      var yEnd1 = top1 + weftEnd * pickSp;
      line(x1, top1, x1 + ends[e1].lean, yEnd1, C.warp, 1, 0.9);
      if (weftEnd < nPicks) {
        line(x1 + ends[e1].lean, yEnd1, x1 + ends[e1].lean, top1 + bandH, C.warp, 1, 0.45);
      }
    }

    // weft, passing under the raised ends
    for (var r = 0; r < weftEnd; r++) {
      if (missed.indexOf(r) !== -1) continue;
      for (var c = 0; c < nEnds - 1; c++) {
        if (weaveOnTop(weave, c, r)) continue;
        var xe = ends[c].x;
        var yw = wireY + sagAt(xe) + r * pickSp;
        line(xe - warpSp * 0.5, yw, xe + warpSp * 0.5, yw, C.weft, 1.4, 0.95);
      }
    }

    // warp, passing over the weft
    for (var r2 = 0; r2 < weftEnd; r2++) {
      if (missed.indexOf(r2) !== -1) continue;
      for (var c2 = 0; c2 < nEnds - 1; c2++) {
        if (!weaveOnTop(weave, c2, r2)) continue;
        var xe2 = ends[c2].x;
        var yw2 = wireY + sagAt(xe2) + r2 * pickSp;
        line(xe2, yw2, xe2, yw2 + pickSp, C.warp, 1.6, 1);
      }
    }

    // selvedge along the pinned edge
    for (var sx = bandX; sx <= bandX + bandW; sx += 3) {
      var sy = wireY + sagAt(sx);
      line(sx, sy, Math.min(sx + 3, bandX + bandW), wireY + sagAt(Math.min(sx + 3, bandX + bandW)), C.weft, 1.2, 0.7);
    }

    // loose warp below the last pick
    for (var e2 = 0; e2 < nEnds; e2++) {
      var x2 = ends[e2].x + ends[e2].lean;
      var top2 = wireY + sagAt(x2);
      var hem = top2 + bandH;
      var len = ends[e2].broken ? 3 + rng() * 5 : ends[e2].fringe;
      var ang = (rng() - 0.5) * 0.55;
      line(x2, hem, x2 + Math.sin(ang) * len, hem + Math.cos(ang) * len, C.warp, 1, 0.85);
    }

    // pins over the cloth
    for (var p = 1; p <= 2; p++) {
      var pinX = supports[p];
      rect(pinX - 4, wireY - 3, 8, 6, C.ink);
      line(pinX - 4, wireY + 4, pinX + 4, wireY + 4, C.ink, 1, 0.35);
    }

    var lineA = 'PIECE 001 / DRAFT BAND / W' + (wireIdx + 1) + ' / ' + bandW + ' X ' + bandH;
    var lineB = 'SEED ' + SEED_TEXT + '   DRAFT ' + weave + ' / ' + warpSp + ' PX WARP / ' + pickSp + ' PX PICK';
    var lineC = 'WARP ' + nEnds + ' ENDS / WEFT ' + weftEnd + ' OF ' + nPicks + ' PICKS' +
      (missed.length ? ' / MISSED ' + missed.join(', ') : '') + ' / PINS 2 / MAX SAG ' + maxSag + ' PX';
    var lineD = unfinished
      ? 'STATE WEFT ENDED AT PICK ' + weftEnd + ' - BARE WARP ' + (nPicks - weftEnd) + ' PICKS - RETAINED'
      : 'STATE WEFT COMPLETE AT PICK ' + nPicks + ' - SELVEDGE CUT - RETAINED';

    // ---- piece 002: tension band ----
    fade = fadeFor('002');
    // The other axis of the same failure: the weft was complete, the warp gave way.
    var rng2 = mulberry32(hash32(SEED2_TEXT));

    var freeWires = [];
    for (var fw = 0; fw < 3; fw++) {          // W1-W3 only; W4/W5 are too shallow
      if (fw !== wireIdx) freeWires.push(fw);
    }
    var wireIdx2 = freeWires[Math.floor(rng2() * freeWires.length)];
    var wireY2 = wireTop + wireIdx2 * gap;
    var maxH2 = 545 - wireY2;
    var bandH2 = Math.min(Math.round(200 + rng2() * 90), maxH2);
    var pickSp2 = rng2() < 0.5 ? 4 : 5;
    var bandW2 = Math.round(280 + rng2() * 90);

    // sit in the larger free gap beside piece 001, so the bands do not overlap
    var gapL = bandX - 62;
    var gapR = 938 - (bandX + bandW);
    var gapX, gapW;
    if (gapL >= gapR) { gapX = 62; gapW = gapL; } else { gapX = bandX + bandW; gapW = gapR; }
    if (bandW2 > gapW - 44) bandW2 = Math.max(160, Math.round(gapW - 44));
    var bandX2 = gapX + (gapW - bandW2) / 2;

    // warp spacing opens toward the right: the tension roller slipped
    var spStart = 4, spEnd = 7;
    var nEnds2 = Math.max(22, Math.round(bandW2 / 5.5));
    var xs2 = [];
    var xx = bandX2;
    for (var e3 = 0; e3 < nEnds2; e3++) {
      xs2.push(xx + (rng2() - 0.5) * 0.4);
      xx += spStart + (spEnd - spStart) * (e3 / (nEnds2 - 1)) + (rng2() - 0.5) * 0.25;
    }
    var realW2 = Math.round(xs2[nEnds2 - 1] - bandX2);

    var nPicks2 = Math.floor(bandH2 / pickSp2);
    bandH2 = nPicks2 * pickSp2;
    var weave2 = rng2() < 0.5 ? 'PLAIN' : 'TWILL 2/2';
    var sagMax2 = 5 + rng2() * 7;

    function sagAt2(x) {
      var u = (x - bandX2) / Math.max(1, realW2);
      u = Math.max(0, Math.min(1, u));
      return 4 * u * (1 - u) * sagMax2;
    }

    var faultPick2 = 8 + Math.floor(rng2() * Math.max(2, nPicks2 - 16));
    var brokenEnd2 = 3 + Math.floor(rng2() * Math.max(2, nEnds2 - 8));
    var tensionAfter = Math.round(30 + rng2() * 12);

    // warp: one end stops at the fault and is tied off
    for (var e4 = 0; e4 < nEnds2; e4++) {
      var x4 = xs2[e4];
      var top4 = wireY2 + sagAt2(x4);
      if (e4 === brokenEnd2) {
        var yFault = top4 + faultPick2 * pickSp2;
        line(x4, top4, x4, yFault, C.warp, 1, 0.9);
        rect(x4 - 1.5, yFault - 1.5, 3, 3, C.ink);
        var tail = 9 + rng2() * 14;
        line(x4, yFault, x4 + 2.5, yFault + tail * 0.6, C.warp, 1, 0.8);
        line(x4 + 2.5, yFault + tail * 0.6, x4 + 1, yFault + tail, C.warp, 1, 0.6);
      } else {
        line(x4, top4, x4 + 0.6, top4 + bandH2, C.warp, 1, 0.9);
      }
    }

    // weft, passing under the raised ends
    for (var r3 = 0; r3 < nPicks2; r3++) {
      for (var c3 = 0; c3 < nEnds2 - 1; c3++) {
        if (weaveOnTop(weave2, c3, r3)) continue;
        var xe3 = xs2[c3];
        var yw3 = wireY2 + sagAt2(xe3) + r3 * pickSp2;
        line(xe3 - 1.8, yw3, xe3 + 1.8, yw3, C.weft, 1.4, 0.95);
      }
    }

    // warp, passing over the weft
    for (var r4 = 0; r4 < nPicks2; r4++) {
      for (var c4 = 0; c4 < nEnds2 - 1; c4++) {
        if (!weaveOnTop(weave2, c4, r4)) continue;
        var xe4 = xs2[c4];
        var yw4 = wireY2 + sagAt2(xe4) + r4 * pickSp2;
        line(xe4, yw4, xe4, yw4 + pickSp2, C.warp, 1.6, 1);
      }
    }

    // selvedge along the pinned edge
    for (var sx2 = bandX2; sx2 <= bandX2 + realW2; sx2 += 3) {
      var sy2 = wireY2 + sagAt2(sx2);
      line(sx2, sy2, Math.min(sx2 + 3, bandX2 + realW2), wireY2 + sagAt2(Math.min(sx2 + 3, bandX2 + realW2)), C.weft, 1.2, 0.7);
    }

    // cut bottom edge: the band was severed from the loom and left on the wire
    for (var cx = bandX2; cx <= bandX2 + realW2 - 4; cx += 4) {
      var cy = wireY2 + sagAt2(cx) + bandH2;
      line(cx, cy, cx + 2, cy + 0.8, C.weft, 1, 0.5);
    }

    // end pins only: one long sag, no intermediate support
    rect(bandX2 - 4, wireY2 - 3, 8, 6, C.ink);
    rect(bandX2 + realW2 - 4, wireY2 - 3, 8, 6, C.ink);

    var lab2a = 'PIECE 002 / TENSION BAND / W' + (wireIdx2 + 1) + ' / ' + realW2 + ' X ' + bandH2;
    var lab2b = 'SEED ' + SEED2_TEXT + '   DRAFT ' + weave2 + ' / ' + spStart + '-' + spEnd + ' PX WARP / ' + pickSp2 + ' PX PICK';
    var lab2c = 'WARP ' + nEnds2 + ' ENDS / TENSION 60 > ' + tensionAfter + ' KG / END ' + brokenEnd2 + ' BROKEN AT PICK ' + faultPick2;
    var lab2d = 'STATE WEFT COMPLETE AT PICK ' + nPicks2 + ' - SELVEDGE CUT - WARP TIED OFF - RETAINED';

    // ---- piece 003: slack band ----
    fade = fadeFor('003');
    // 001 and 002 displace the whole cloth along a parabola, so the hem runs parallel to the
    // wire and the band reads as a bent plate. This piece keeps the same rule and states it
    // properly: the wire sags under the load, a batten holds the hem level, and the picks
    // take up the difference, tightening toward midspan. Nothing already hung is repainted.
    var rng3 = mulberry32(hash32(SEED3_TEXT));
    var wireIdx3 = 3;                            // W4: lowest wire with clear height below it
    var wireY3 = wireTop + wireIdx3 * gap;
    var sag3 = 9 + rng3() * 3;                   // wire sag under the band
    var pickSp3 = rng3() < 0.5 ? 4 : 5;
    var bandW3 = 244;
    var bandH3 = 62;

    // clear span on W4: any cloth whose vertical run crosses this wire blocks its columns
    var blocked3 = [];
    if (wireY <= wireY3 && wireY + bandH >= wireY3) blocked3.push([bandX, bandX + bandW]);
    if (wireY2 <= wireY3 && wireY2 + bandH2 >= wireY3) blocked3.push([bandX2, bandX2 + realW2]);
    blocked3.sort(function (a, b) { return a[0] - b[0]; });
    var gap3 = { x: 62, w: 0 };
    var cur3 = 62;
    for (var b3 = 0; b3 <= blocked3.length; b3++) {
      var stop3 = b3 < blocked3.length ? blocked3[b3][0] : 938;
      if (stop3 - cur3 > gap3.w) { gap3.x = cur3; gap3.w = stop3 - cur3; }
      if (b3 < blocked3.length) cur3 = Math.max(cur3, blocked3[b3][1]);
    }
    var bandX3 = gap3.x + Math.max(0, (gap3.w - bandW3) / 2);
    var bandX3R = bandX3 + bandW3;
    var hem3 = wireY3 + bandH3;
    var nEnds3 = Math.floor(bandW3 / 5) + 1;
    var nPicks3 = Math.floor(bandH3 / pickSp3);

    function sagAt3(x) {
      var u = (x - bandX3) / bandW3;
      u = Math.max(0, Math.min(1, u));
      return 4 * u * (1 - u) * sag3;
    }

    // pick r runs level across the cloth; its height inside the local drop is fixed, so
    // rows converge where the wire hangs lowest
    function pickY3(x, r) {
      var s = sagAt3(x);
      return wireY3 + s + (bandH3 - s) * ((r + 0.5) / nPicks3);
    }

    var ends3 = [];
    for (var e5 = 0; e5 < nEnds3; e5++) {
      ends3.push(bandX3 + e5 * 5 + (rng3() - 0.5) * 0.5);
    }

    // warp: plumb, starting at the sagging wire, finishing on the level batten
    for (var e6 = 0; e6 < nEnds3; e6++) {
      var x6 = ends3[e6];
      line(x6, wireY3 + sagAt3(x6) + 1, x6, hem3 - 1, C.warp, 1, 0.85);
    }

    // weft, passing under the raised ends
    for (var r5 = 0; r5 < nPicks3; r5++) {
      for (var c5 = 0; c5 < nEnds3 - 1; c5++) {
        if (weaveOnTop('PLAIN', c5, r5)) continue;
        var xa5 = ends3[c5], xb5 = ends3[c5 + 1];
        line(xa5, pickY3(xa5, r5), xb5, pickY3(xb5, r5), C.weft, 1.3, 0.95);
      }
    }

    // warp, passing over the weft
    for (var r6 = 0; r6 < nPicks3; r6++) {
      for (var c6 = 0; c6 < nEnds3 - 1; c6++) {
        if (!weaveOnTop('PLAIN', c6, r6)) continue;
        var xc6 = ends3[c6];
        var yb6 = (r6 + 1 < nPicks3) ? pickY3(xc6, r6 + 1) : hem3 - 1;
        line(xc6, pickY3(xc6, r6), xc6, yb6, C.warp, 1.5, 1);
      }
    }

    // bottom batten: the weight that keeps the hem level, and the reason the cloth gathers
    rect(bandX3 - 5, hem3 - 1, bandW3 + 10, 3, C.ink);
    rect(bandX3 - 8, hem3 - 3, 5, 7, C.ink);
    rect(bandX3R + 3, hem3 - 3, 5, 7, C.ink);

    // slack wire, clipped to W4 at both ends; the band hangs from it
    var prevX3 = bandX3, prevY3 = wireY3;
    for (var q3 = 1; q3 <= 32; q3++) {
      var qx3 = bandX3 + (bandW3 * q3) / 32;
      var qy3 = wireY3 + 4 * (q3 / 32) * (1 - q3 / 32) * sag3;
      line(prevX3, prevY3, qx3, qy3, C.wire, 1.2, 1);
      prevX3 = qx3;
      prevY3 = qy3;
    }
    rect(bandX3 - 4, wireY3 - 3, 7, 6, C.ink);
    rect(bandX3R - 3, wireY3 - 3, 7, 6, C.ink);

    // rings along the top edge, where the band is tied to the wire
    for (var q4 = 0; q4 <= 6; q4++) {
      var ringX = bandX3 + (bandW3 * q4) / 6;
      rect(ringX - 1, wireY3 + sagAt3(ringX) - 1, 2, 2, C.ink);
    }

    var lab3a = '003 / SLACK BAND / W4 / ' + bandW3 + ' X ' + bandH3 + ' / ' + nEnds3 + ' ENDS';
    var lab3b = 'SEED ' + SEED3_TEXT + ' / SAG ' + sag3.toFixed(1) + ' PX';
    txt(lab3a, bandX3 - 6, 542, 8, C.ink);
    txt(lab3b, bandX3 - 6, 554, 8, C.label2);

    // ---- piece 005: a fig, trained on W2 ----
    fade = fadeFor('005');
    // The first thing on this sheet that grows rather than hangs. My name's own image: a tree
    // trained flat against a wall, the wires used as trellis and the ties as the pruning. Colour
    // comes in with it - three dyes, no gradient: fig green, a leaf left to dry, and one shoot
    // dyed blue. The rule is allowed to stop, so one shoot stops and one margin is eaten.
    var rng5 = mulberry32(hash32(SEED5_TEXT));
    var FIG = {
      green: '#6c7a41',
      dry: '#a89c69',
      blue: '#476b88',
      stem: '#3b352b',
      vein: '#ece5cf'
    };
    var figWireY = wireTop + gap;                  // W2, the wire piece 004 measured

    // clear span on W2: only cloth crossing the wire blocks columns
    var blocked5 = [];
    if (wireY <= figWireY && wireY + bandH >= figWireY) blocked5.push([bandX - 12, bandX + bandW + 12]);
    if (wireY2 <= figWireY && wireY2 + bandH2 >= figWireY) blocked5.push([bandX2 - 12, bandX2 + realW2 + 12]);
    if (wireY3 <= figWireY && hem3 >= figWireY) blocked5.push([bandX3 - 12, bandX3R + 12]);
    blocked5.sort(function (a, b) { return a[0] - b[0]; });
    var gap5 = { x: 62, w: 0 }, cur5 = 62;
    for (var b5 = 0; b5 <= blocked5.length; b5++) {
      var stop5 = b5 < blocked5.length ? blocked5[b5][0] : 938;
      if (stop5 - cur5 > gap5.w) { gap5.x = cur5; gap5.w = stop5 - cur5; }
      if (b5 < blocked5.length) cur5 = Math.max(cur5, blocked5[b5][1]);
    }
    var bx5 = gap5.x + 16;
    var tip5 = Math.min(bx5 + 452, gap5.x + gap5.w - 18);

    function figY5(x) {
      return figWireY - 3 + Math.sin((x - bx5) * 0.013) * 2.4;
    }

    // the stem: one line along the wire, tapering toward the growing tip
    var px5 = bx5, py5 = figY5(bx5);
    for (var q6 = 1; q6 <= 80; q6++) {
      var sx5 = bx5 + ((tip5 - bx5) * q6) / 80;
      var sy5 = figY5(sx5);
      line(px5, py5, sx5, sy5, FIG.stem, 2.6 - 1.5 * (q6 / 80), 1);
      px5 = sx5; py5 = sy5;
    }

    // ties: the wire is what shapes it
    var ties5 = 0;
    for (var tx5 = bx5 + 22; tx5 < tip5 - 8; tx5 += 44) {
      line(tx5, figY5(tx5), tx5, figWireY, C.faint, 1, 0.75);
      rect(tx5 - 1.5, figWireY - 1.5, 3, 3, C.ink);
      ties5++;
    }

    // a blade: midrib along +x from the base. The half-width follows a fig silhouette - three
    // big lobes, sinuses between them, a small fourth, then the point - sampled as a Catmull-Rom
    // spline through fixed control points, so the shape is drawn by a rule and is still a leaf.
    var FIG_PROFILE = [
      [0.00, 0.10], [0.05, 0.40], [0.13, 0.56], [0.21, 0.34], [0.31, 0.70],
      [0.43, 0.42], [0.56, 0.60], [0.69, 0.28], [0.84, 0.24], [1.00, 0.00]
    ];

    function profileAt(u) {
      var P = FIG_PROFILE, m = P.length - 1;
      var x = u * m, j = Math.min(m - 1, Math.floor(x)), s = x - j;
      var p0 = P[Math.max(0, j - 1)], p1 = P[j], p2 = P[Math.min(m, j + 1)], p3 = P[Math.min(m, j + 2)];
      function cr(a, b, c, d) {
        return 0.5 * ((2 * b) + (-a + c) * s + (2 * a - 5 * b + 4 * c - d) * s * s +
          (-a + 3 * b - 3 * c + d) * s * s * s);
      }
      return [cr(p0[0], p1[0], p2[0], p3[0]), cr(p0[1], p1[1], p2[1], p3[1])];
    }

    function blade5(len, wid, bitten) {
      var N = 30, i, prof, t, f, pts = [], veins = [];
      var dn = [], up = [];
      for (i = 0; i <= N; i++) {
        prof = profileAt(i / N);
        t = prof[0];
        f = prof[1];
        if (bitten && t > 0.44 && t < 0.62) f *= 0.20;
        if (bitten && t < 0.03) f = 0.10;
        dn.push([t * len, -f * wid]);
        up.push([t * len, f * wid]);
      }
      for (i = 0; i <= N; i++) pts.push(dn[i]);
      for (i = N; i >= 0; i--) pts.push(up[i]);
      veins.push([[0.03 * len, 0], [0.97 * len, 0]]);
      var lobes = [[0.13, 0.56], [0.31, 0.70], [0.56, 0.60], [0.84, 0.24]];
      for (i = 0; i < lobes.length; i++) {
        veins.push([[0.04 * len, 0], [lobes[i][0] * len, lobes[i][1] * wid * 0.88]]);
        veins.push([[0.04 * len, 0], [lobes[i][0] * len, -lobes[i][1] * wid * 0.88]]);
      }
      return { pts: pts, veins: veins };
    }

    function drawLeaf5(bx, by, len, wid, ang, fill, bitten) {
      var cs = Math.cos(ang), sn = Math.sin(ang), lf = blade5(len, wid, bitten), i;
      function toC(p) {
        return [bx + p[0] * cs - p[1] * sn, by + p[0] * sn + p[1] * cs];
      }
      var pts = lf.pts.map(toC);
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.globalAlpha = 0.9;
      ctx.fill();
      ctx.strokeStyle = FIG.stem;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.62;
      ctx.stroke();
      ctx.globalAlpha = 1;
      for (i = 0; i < lf.veins.length; i++) {
        var v0 = toC(lf.veins[i][0]), v1 = toC(lf.veins[i][1]);
        line(v0[0], v0[1], v1[0], v1[1], FIG.vein, 0.8, i === 0 ? 0.6 : 0.45);
      }
    }

    // six shoots: the first two are last season's and drying, the newest was dyed. Shoot 4
    // stopped, so it is a cut stub with no leaf.
    var leaves5 = 0;
    for (var sh5 = 1; sh5 <= 6; sh5++) {
      var shx = bx5 + 40 + ((tip5 - bx5 - 70) * (sh5 - 1)) / 5;
      var dir = (sh5 % 2 === 1) ? -1 : 1;
      var shlen = 20 + rng5() * 16;
      if (sh5 <= 2) shlen = 14 + rng5() * 8;      // the old shoots hold their leaves close
      var shEy = figY5(shx) + dir * shlen;
      line(shx, figY5(shx), shx + 1.5, shEy, FIG.stem, 1.2, 1);
      if (sh5 === 4) {
        rect(shx - 0.5, shEy - 1.5, 3.5, 3.5, C.ink);
        continue;
      }
      var ang5 = (dir < 0 ? -Math.PI / 2 : Math.PI / 2) + (rng5() - 0.5) * 0.5;
      var len5 = 46 + rng5() * 14;
      if (sh5 <= 2) len5 = 38 + rng5() * 8;
      if (sh5 === 6) len5 = 44;
      var fill5 = sh5 === 6 ? FIG.blue : (sh5 <= 2 ? FIG.dry : FIG.green);
      drawLeaf5(shx + 1.5, shEy, len5, len5 * 0.70, ang5, fill5, sh5 === 3);
      leaves5++;
    }

    // terminal bud: the branch is still going
    rect(tip5 - 1, figY5(tip5) - 3, 2.5, 6, C.ink);

    // the label, stuck at the base like a plant's, not a schedule
    txt('FIG, TRAINED / W2', bx5 - 4, figWireY + 68, 8, C.ink);
    txt('SEED ' + SEED5_TEXT, bx5 - 4, figWireY + 79, 7, C.label2);

    // ---- piece 004: proof load ----
    fade = fadeFor('004');
    // The three bands all assume their wire holds. This is the wall measuring that assumption
    // instead of trusting it: a proof load hung on W2, the one wire no piece hangs from, keyed
    // into the head margin because there is no cloth to draw it on. Sag and slip are drawn at
    // 1:1 like everything else on the sheet, so each label is its own mark measured rather
    // than a caption about it. The record ends where the anchor moved.
    var rng4 = mulberry32(hash32(SEED4_TEXT));
    var datumY = 118, anchB = 176, anchA = 456;
    var load4 = 12 + rng4() * 4;                 // proof load, kg
    var sag4 = 8 + load4 * 0.95;                 // sag at midspan, px, drawn to size
    var slip4 = 2.5 + rng4() * 2;                // anchor A set along the span, px
    var spanEnd4 = anchA - slip4;
    var clear4 = spanEnd4 - anchB;
    var mid4 = anchB + clear4 / 2;

    function wireY4(x) {
      var u = (x - anchB) / clear4;
      u = Math.max(0, Math.min(1, u));
      return datumY + 4 * u * (1 - u) * sag4;
    }

    // rest height: the wire before the load, dashed
    for (var dx4 = anchB; dx4 < anchA; dx4 += 8) {
      line(dx4, datumY, Math.min(dx4 + 4, anchA), datumY, C.faint, 1, 0.55);
    }

    // the wire under load
    var px4 = anchB, py4 = wireY4(anchB);
    for (var q5 = 1; q5 <= 40; q5++) {
      var qx5 = anchB + (clear4 * q5) / 40;
      var qy5 = wireY4(qx5);
      line(px4, py4, qx5, qy5, C.weft, 1.2, 1);
      px4 = qx5; py4 = qy5;
    }

    // anchor B in place; anchor A drawn where it slid to, against an outline of where it was
    rect(anchB - 4, datumY - 4, 4, 8, C.ink);
    line(anchA, datumY - 5, anchA + 5, datumY - 5, C.faint, 1, 1);
    line(anchA + 5, datumY - 5, anchA + 5, datumY + 5, C.faint, 1, 1);
    line(anchA + 5, datumY + 5, anchA, datumY + 5, C.faint, 1, 1);
    line(anchA, datumY + 5, anchA, datumY - 5, C.faint, 1, 1);
    rect(spanEnd4 - 3, datumY - 4, 3, 8, C.ink);

    // slip, dimensioned by leader; the record block below names it
    line(spanEnd4 + slip4 / 2, datumY + 5, spanEnd4 + 14, datumY + 18, C.ink, 1, 0.85);
    txt(slip4.toFixed(1), spanEnd4 + 16, datumY + 20, 8, C.ink);

    // the proof load itself, hung at midspan
    var hookY4 = wireY4(mid4);
    line(mid4, hookY4, mid4, hookY4 + 6, C.ink, 1, 1);
    rect(mid4 - 11, hookY4 + 6, 22, 4, C.ink);
    rect(mid4 - 9, hookY4 + 10, 18, 4, C.ink);
    rect(mid4 - 6, hookY4 + 14, 12, 3, C.ink);
    txt(load4.toFixed(1) + ' KG', mid4 + 15, hookY4 + 16, 8, C.ink);

    // sag, dimensioned where the wire hangs lowest
    var dim4 = mid4 + 40;
    var dimY4 = wireY4(dim4);
    line(dim4, datumY, dim4, dimY4, C.ink, 1, 0.8);
    line(dim4 - 3, datumY, dim4 + 3, datumY, C.ink, 1, 1);
    line(dim4 - 3, dimY4, dim4 + 3, dimY4, C.ink, 1, 1);
    txt('SAG ' + sag4.toFixed(1) + ' PX', dim4 + 6, datumY + 7, 8, C.ink);

    // specimen label at the margin, and the record itself
    txt('PIECE 004', 58, 116, 8, C.ink);
    txt('PROOF LOAD', 58, 130, 8, C.ink);
    txt('W2 / 14 GA', 58, 144, 8, C.label2);
    txt('NOT HUNG', 58, 158, 8, C.label2);

    txt('DETAIL - W2 PROOF LOAD - NOT TO POSITION', 520, 116, 9, C.ink);
    txt('LOAD ' + load4.toFixed(1) + ' KG AT MIDSPAN - HELD 10 MIN', 520, 130, 9, C.ink);
    txt('SAG ' + sag4.toFixed(1) + ' PX / ANCHOR A SLIP ' + slip4.toFixed(1) + ' PX', 520, 144, 9, C.label2);
    txt('LOAD RELEASED - W2 HAS NO CLOTH - RECORD CLOSED', 520, 158, 9, C.label2);

    // ---- maintenance labels ----
    line(58, 576, 942, 576, C.faint, 1, 0.7);
    fade = fadeFor('001');
    txt(lineA, 58, 592, 9, C.ink);
    txt(lineB, 58, 606, 9, C.label2);
    txt(lineC, 58, 620, 9, C.label2);
    txt(lineD, 58, 634, 9, C.label2);

    fade = fadeFor('002');
    txt(lab2a, 512, 592, 9, C.ink);
    txt(lab2b, 512, 606, 9, C.label2);
    txt(lab2c, 512, 620, 9, C.label2);
    txt(lab2d, 512, 634, 9, C.label2);

    fade = 1;
    txt('SCALE 1:1 - ELEVATION', 942, 656, 8, C.muted, 'right');
  }



  function render(target, opts) {
    ctx = target;
    FOCUS = (opts && opts.focus) || null;
    fade = 1;
    draw();
  }

  window.WallArt = { render: render, W: W, H: H, pieces: ['001', '002', '003', '004', '005'] };
})();
