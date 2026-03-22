// templates.js v5 — 15 Executive Layouts
// Slide canvas: 10" wide × 5.625" tall (LAYOUT_16x9)
// All measurements in inches.

const W = 10, H = 5.625;
const FONT_TITLE  = "Georgia";
const FONT_BODY   = "Calibri";
const makeShadow  = () => ({ type:"outer", blur:8, offset:3, angle:135, color:"000000", opacity:0.10 });

// ─── PRIMITIVE HELPERS ─────────────────────────────────────────────────────────

// Standard dark header bar across full width
function hdr(pres, slide, title, pal, h=1.0) {
  slide.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:W, h, fill:{color:pal.dark} });
  slide.addText(title||"", {
    x:0.4, y:0, w:9.2, h,
    fontSize:22, bold:true, color:"FFFFFF", fontFace:FONT_TITLE, valign:"middle", margin:0
  });
}

// Subtitle line below header
function sub(slide, text, pal, y=1.06) {
  slide.addText(text||"", {
    x:0.4, y, w:9.2, h:0.42,
    fontSize:13, color:pal.dark, fontFace:FONT_TITLE, italic:true
  });
}

// White card with shadow
function wCard(pres, slide, x, y, w, h) {
  slide.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill:{color:"FFFFFF"}, shadow:makeShadow() });
}

// Colored rectangle (accent bar, panel, etc)
function rect(slide, x, y, w, h, color, transparency=0) {
  slide.addShape("rect", { x, y, w, h, fill:{color, transparency} });
}

// Small filled oval (dot)
function oval(pres, slide, cx, cy, r, color) {
  slide.addShape(pres.shapes.OVAL, { x:cx-r, y:cy-r, w:r*2, h:r*2, fill:{color} });
}

// Text helper with all options
function txt(slide, text, x, y, w, h, opts={}) {
  slide.addText(text||"", { x, y, w, h, fontFace:FONT_BODY, fontSize:13, color:"444444", valign:"top", ...opts });
}

// Bullet point rows helper — renders a list of strings as left-bar bullets
function bulletRows(slide, points, x, y, w, availH, pal, barColor) {
  const n = points.length;
  const rh = availH / n;
  points.forEach((pt, i) => {
    rect(slide, x, y + i*rh + rh*0.18, 0.06, rh*0.55, barColor);
    txt(slide, pt, x+0.14, y + i*rh, w-0.14, rh, { fontSize:12, color:"444444", valign:"middle" });
  });
}

// ─── 1. FOUR PILLARS ──────────────────────────────────────────────────────────
function layout_four_pillars(pres, slide, d, p) {
  slide.background = { color: p.light };
  const hasSubtitle = !!d.subtitle;
  hdr(pres, slide, d.title, p);
  if (hasSubtitle) sub(slide, d.subtitle, p);

  const pillars = (d.pillars || []).slice(0, 4);
  const sy = hasSubtitle ? 1.56 : 1.1;
  const sh = H - sy - 0.15;
  const pw = (W - 0.56 - 0.12*3) / 4;
  const bgColors = [p.dark, p.accent, p.dark, p.accent];

  pillars.forEach((item, i) => {
    const x = 0.28 + i * (pw + 0.12);
    // Card
    slide.addShape(pres.shapes.RECTANGLE, { x, y:sy, w:pw, h:sh, fill:{color:bgColors[i]}, shadow:makeShadow() });
    // Roman numeral
    txt(slide, ["I","II","III","IV"][i], x, sy+0.15, pw, 0.65, {
      fontSize:28, bold:true, color:"FFFFFF", fontFace:FONT_TITLE, align:"center", opacity:55
    });
    // Divider line
    rect(slide, x+pw/2-0.55, sy+0.82, 1.1, 0.05, "FFFFFF");
    // Heading
    txt(slide, item.heading||"", x+0.1, sy+0.95, pw-0.2, 0.55, {
      fontSize:13, bold:true, color:"FFFFFF", fontFace:FONT_TITLE, align:"center", valign:"middle"
    });
    // Body
    txt(slide, item.body||"", x+0.13, sy+1.58, pw-0.26, sh-1.78, {
      fontSize:11, color:"EEEEEE", align:"center", valign:"top"
    });
    // Metric footer (if provided)
    if (item.metric) {
      rect(slide, x, sy+sh-0.52, pw, 0.52, "00000033");
      txt(slide, item.metric, x, sy+sh-0.52, pw, 0.52, {
        fontSize:12, bold:true, color:"FFFFFF", fontFace:FONT_TITLE, align:"center", valign:"middle"
      });
    }
  });
}

// ─── 2. PROCESS FLOW ──────────────────────────────────────────────────────────
function layout_process_flow(pres, slide, d, p) {
  slide.background = { color: p.light };
  const hasSubtitle = !!d.subtitle;
  hdr(pres, slide, d.title, p);
  if (hasSubtitle) sub(slide, d.subtitle, p);

  const steps = (d.steps || []).slice(0, 4);
  const sy = hasSubtitle ? 1.56 : 1.1;
  const sh = H - sy - 0.15;
  const sw = 2.2;
  const totalGap = W - 0.56 - sw*steps.length;
  const gap = totalGap / (steps.length - 1);
  const bgColors = [p.dark, p.accent, p.dark, p.accent];

  steps.forEach((s, i) => {
    const x = 0.28 + i * (sw + gap);
    const bg = bgColors[i];
    // Card
    slide.addShape(pres.shapes.RECTANGLE, { x, y:sy, w:sw, h:sh, fill:{color:bg}, shadow:makeShadow() });
    // Number circle
    oval(pres, slide, x+sw/2, sy+0.65, 0.38, "FFFFFF");
    txt(slide, String(i+1), x+sw/2-0.38, sy+0.27, 0.76, 0.76, {
      fontSize:22, bold:true, color:bg, fontFace:FONT_TITLE, align:"center", valign:"middle", margin:0
    });
    // Step title
    txt(slide, s.title||"", x+0.1, sy+1.38, sw-0.2, 0.52, {
      fontSize:13, bold:true, color:"FFFFFF", fontFace:FONT_TITLE, align:"center", valign:"middle"
    });
    // Step body
    txt(slide, s.body||"", x+0.15, sy+1.98, sw-0.3, sh-2.12, {
      fontSize:11, color:"EEEEEE", align:"center", valign:"top"
    });
    // Arrow connector
    if (i < steps.length - 1) {
      slide.addShape(pres.shapes.LINE, {
        x: x+sw, y: sy+sh/2, w: gap, h: 0,
        line: { color:"BBBBBB", width:1.5 }
      });
      // Arrowhead
      txt(slide, "›", x+sw+gap/2-0.15, sy+sh/2-0.22, 0.3, 0.3, {
        fontSize:16, color:"BBBBBB", align:"center", valign:"middle"
      });
    }
  });
}

// ─── 3. ICON GRID ─────────────────────────────────────────────────────────────
function layout_icon_grid(pres, slide, d, p) {
  slide.background = { color: p.light };
  hdr(pres, slide, d.title, p);

  const items = (d.items || []).slice(0, 4);
  const cw = 4.55, ch = 2.1, gap = 0.15;
  const accentColors = [p.accent, p.dark, p.dark, p.accent];

  items.forEach((item, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.28 + col*(cw+gap), y = 1.1 + row*(ch+gap);
    wCard(pres, slide, x, y, cw, ch);
    // Left accent bar
    rect(slide, x, y, 0.14, ch, accentColors[i]);
    // Number circle
    oval(pres, slide, x+0.52, y+0.28, 0.24, accentColors[i]);
    txt(slide, String(i+1), x+0.28, y+0.04, 0.48, 0.48, {
      fontSize:13, bold:true, color:"FFFFFF", fontFace:FONT_TITLE, align:"center", valign:"middle", margin:0
    });
    // Heading
    txt(slide, item.heading||"", x+0.9, y+0.15, cw-1.05, 0.5, {
      fontSize:14, bold:true, color:p.dark, fontFace:FONT_TITLE, valign:"middle"
    });
    // Body
    txt(slide, item.body||"", x+0.25, y+0.72, cw-0.42, ch-0.88, {
      fontSize:12, color:"444444", valign:"top"
    });
  });
}

// ─── 4. TWO COLUMN CONTRAST ───────────────────────────────────────────────────
function layout_two_column(pres, slide, d, p) {
  slide.background = { color: p.light };
  hdr(pres, slide, d.title, p);

  const sy = 1.1, sh = H - sy - 0.15, cw = 4.5;
  const left = d.left || {}, right = d.right || {};

  // Left card
  wCard(pres, slide, 0.28, sy, cw, sh);
  rect(slide, 0.28, sy, cw, 0.52, p.accent);
  txt(slide, left.header||"", 0.38, sy, cw-0.2, 0.52, {
    fontSize:13, bold:true, color:"FFFFFF", fontFace:FONT_TITLE, valign:"middle", margin:0
  });
  bulletRows(slide, left.points||[], 0.36, sy+0.62, cw-0.2, sh-0.72, p, p.accent);

  // Right card
  wCard(pres, slide, 5.22, sy, cw, sh);
  rect(slide, 5.22, sy, cw, 0.52, p.dark);
  txt(slide, right.header||"", 5.32, sy, cw-0.2, 0.52, {
    fontSize:13, bold:true, color:"FFFFFF", fontFace:FONT_TITLE, valign:"middle", margin:0
  });
  bulletRows(slide, right.points||[], 5.3, sy+0.62, cw-0.18, sh-0.72, p, p.dark);
}

// ─── 5. CAPABILITY GRID ────────────────────────────────────────────────────────
function layout_capability_grid(pres, slide, d, p) {
  slide.background = { color: p.light };
  hdr(pres, slide, d.title, p);

  const items = (d.items || []).slice(0, 6);
  const cw = 2.95, ch = 1.98, gap = 0.13;
  const headerColors = [p.dark, p.accent, p.accent, p.dark, p.dark, p.accent];

  items.forEach((item, i) => {
    const col = i%3, row = Math.floor(i/3);
    const x = 0.28 + col*(cw+gap), y = 1.1 + row*(ch+gap);
    wCard(pres, slide, x, y, cw, ch);
    // Colored header bar
    rect(slide, x, y, cw, 0.48, headerColors[i]);
    txt(slide, item.heading||"", x+0.12, y, cw-0.24, 0.48, {
      fontSize:12, bold:true, color:"FFFFFF", fontFace:FONT_TITLE, valign:"middle", margin:0
    });
    txt(slide, item.body||"", x+0.12, y+0.54, cw-0.24, ch-0.64, {
      fontSize:11, color:"444444", valign:"top"
    });
  });
}

// ─── 6. CURRENT TO FUTURE ──────────────────────────────────────────────────────
function layout_current_to_future(pres, slide, d, p) {
  slide.background = { color: p.light };
  hdr(pres, slide, d.title, p);

  const sy = 1.1, sh = H - sy - 0.15, cw = 4.12;

  // Left — dark (current)
  slide.addShape(pres.shapes.RECTANGLE, { x:0.28, y:sy, w:cw, h:sh, fill:{color:p.dark}, shadow:makeShadow() });
  txt(slide, d.before_label||"CURRENT STATE", 0.28, sy, cw, 0.5, {
    fontSize:11, bold:true, color:p.accent, fontFace:FONT_BODY, align:"center", valign:"middle", margin:0, charSpacing:1
  });
  (d.before||[]).forEach((pt, i) => {
    rect(slide, 0.42, sy+0.6+i*0.62, 0.06, 0.36, p.accent);
    txt(slide, pt, 0.58, sy+0.56+i*0.62, cw-0.42, 0.44, { fontSize:12, color:"DDDDDD", valign:"middle" });
  });

  // Arrow
  txt(slide, "→", 4.55, sy+sh/2-0.35, 0.8, 0.7, {
    fontSize:32, color:p.accent, fontFace:FONT_TITLE, align:"center", valign:"middle"
  });

  // Right — accent (future)
  slide.addShape(pres.shapes.RECTANGLE, { x:5.52, y:sy, w:cw, h:sh, fill:{color:p.accent}, shadow:makeShadow() });
  txt(slide, d.after_label||"FUTURE STATE", 5.52, sy, cw, 0.5, {
    fontSize:11, bold:true, color:p.dark, fontFace:FONT_BODY, align:"center", valign:"middle", margin:0, charSpacing:1
  });
  (d.after||[]).forEach((pt, i) => {
    rect(slide, 5.66, sy+0.6+i*0.62, 0.06, 0.36, p.dark);
    txt(slide, pt, 5.82, sy+0.56+i*0.62, cw-0.42, 0.44, { fontSize:12, color:p.dark, valign:"middle" });
  });
}

// ─── 7. NUMBERED DELIVERABLES ──────────────────────────────────────────────────
function layout_numbered_deliverables(pres, slide, d, p) {
  slide.background = { color: p.light };
  hdr(pres, slide, d.title, p);

  const items = (d.items || []).slice(0, 5);
  const sy = 1.1, rh = (H - sy - 0.15) / items.length;

  items.forEach((item, i) => {
    const y = sy + i*rh;
    const bg = i%2===0 ? "FFFFFF" : "F4F6F9";
    wCard(pres, slide, 0.28, y, W-0.56, rh-0.08, bg);
    // Number badge
    rect(slide, 0.28, y, 0.65, rh-0.08, i%2===0 ? p.dark : p.accent);
    txt(slide, String(i+1).padStart(2,"0"), 0.28, y, 0.65, rh-0.08, {
      fontSize:18, bold:true, color:"FFFFFF", fontFace:FONT_TITLE, align:"center", valign:"middle", margin:0
    });
    // Heading
    txt(slide, item.heading||"", 1.05, y+0.1, 3.6, rh*0.44, {
      fontSize:13, bold:true, color:p.dark, fontFace:FONT_TITLE, valign:"middle"
    });
    // Body
    txt(slide, item.body||"", 1.05, y+rh*0.46, 7.8, rh*0.48, {
      fontSize:11, color:"555555", valign:"top"
    });
    // Tag pill
    if (item.tag) {
      rect(slide, 8.5, y+(rh-0.08)/2-0.18, 1.2, 0.36, p.accent);
      txt(slide, item.tag, 8.5, y+(rh-0.08)/2-0.18, 1.2, 0.36, {
        fontSize:10, bold:true, color:"FFFFFF", fontFace:FONT_BODY, align:"center", valign:"middle", margin:0
      });
    }
  });
}

// ─── 8. TIMELINE ───────────────────────────────────────────────────────────────
function layout_timeline(pres, slide, d, p) {
  slide.background = { color: p.light };
  hdr(pres, slide, d.title, p);

  const ms = (d.milestones || []).slice(0, 4);
  const lineY = 2.72, sw = 9 / ms.length;

  // Horizontal line
  slide.addShape(pres.shapes.LINE, { x:0.5, y:lineY, w:9, h:0, line:{color:"CCCCCC",width:2} });

  ms.forEach((m, i) => {
    const cx = 0.5 + i*sw + sw/2;
    const dotColor = i%2===0 ? p.dark : p.accent;

    // Period + phase above line
    txt(slide, m.period||"", cx-sw/2, 1.1, sw, 0.42, {
      fontSize:13, bold:true, color:p.dark, fontFace:FONT_TITLE, align:"center"
    });
    txt(slide, m.phase||"", cx-sw/2, 1.55, sw, 0.36, {
      fontSize:11, color:"777777", fontFace:FONT_BODY, align:"center"
    });
    // Vertical connector
    slide.addShape(pres.shapes.LINE, { x:cx, y:1.95, w:0, h:0.58, line:{color:"DDDDDD",width:1} });
    // Dot on timeline
    oval(pres, slide, cx, lineY, 0.23, dotColor);

    // Detail box below timeline
    const bx = 0.5 + i*sw + 0.1, bw = sw - 0.2;
    const by = lineY + 0.38, bh = H - by - 0.18;
    const boxBg = i%2===0 ? p.dark : "FFFFFF";
    slide.addShape(pres.shapes.RECTANGLE, { x:bx, y:by, w:bw, h:bh, fill:{color:boxBg}, shadow:makeShadow() });
    txt(slide, m.detail||"", bx+0.12, by+0.12, bw-0.24, bh-0.24, {
      fontSize:11, color:i%2===0 ? "EEEEEE" : "444444", valign:"top"
    });
  });
}

// ─── 9. RISKS & MITIGATIONS ────────────────────────────────────────────────────
function layout_risks_mitigations(pres, slide, d, p) {
  slide.background = { color: p.light };
  hdr(pres, slide, d.title, p);

  const risks = (d.risks || []).slice(0, 4);
  const sy = 1.1, rh = (H - sy - 0.08) / (risks.length + 1);
  const cols = [
    { label:"RISK",       w:3.5,  x:0.28,  bg:"B91C1C", tc:"FFFFFF" },
    { label:"IMPACT",     w:2.5,  x:3.86,  bg:"D97706", tc:"FFFFFF" },
    { label:"MITIGATION", w:3.3,  x:6.44,  bg:p.dark,   tc:"FFFFFF" },
  ];

  // Header row
  cols.forEach(c => {
    rect(slide, c.x, sy, c.w-0.08, rh, c.bg);
    txt(slide, c.label, c.x, sy, c.w-0.08, rh, {
      fontSize:11, bold:true, color:"FFFFFF", fontFace:FONT_BODY, align:"center", valign:"middle", margin:0, charSpacing:1
    });
  });

  // Data rows
  risks.forEach((r, i) => {
    const y = sy + (i+1)*rh;
    const rowBg = i%2===0 ? "FFFFFF" : "F4F6F9";
    const rowData = [r.risk||"", r.impact||"", r.mitigation||""];
    cols.forEach((c, ci) => {
      slide.addShape(pres.shapes.RECTANGLE, {
        x:c.x, y, w:c.w-0.08, h:rh-0.06,
        fill:{color:rowBg}, line:{color:"E5E7EB",width:0.5}
      });
      txt(slide, rowData[ci], c.x+0.1, y+0.04, c.w-0.28, rh-0.14, {
        fontSize:12, color:ci===0?"991B1B":"444444", bold:ci===0, valign:"middle"
      });
    });
  });
}

// ─── 10. COMPARISON TABLE ──────────────────────────────────────────────────────
function layout_comparison_table(pres, slide, d, p) {
  slide.background = { color: p.light };
  hdr(pres, slide, d.title, p);

  const cols = d.columns || ["Criteria","Option A","Option B"];
  const rows = d.rows || [];
  const sy = 1.1;
  const cw = [2.8, 3.1, 3.1];
  const cx = [0.28, 3.16, 6.34];
  const rowCount = Math.min(rows.length, 6);
  const rh = (H - sy - 0.08) / (rowCount + 1);
  const hColors = [p.dark, p.accent, p.dark];

  // Header row
  cols.forEach((c, i) => {
    rect(slide, cx[i], sy, cw[i]-0.08, rh, hColors[i]);
    txt(slide, c, cx[i], sy, cw[i]-0.08, rh, {
      fontSize:12, bold:true, color:"FFFFFF", fontFace:FONT_TITLE, align:"center", valign:"middle", margin:0
    });
  });

  // Data rows
  rows.slice(0, rowCount).forEach((row, ri) => {
    const y = sy + (ri+1)*rh;
    const rowArr = Array.isArray(row) ? row : (row.cells || [row.criteria, row.a, row.b]);
    const rowBg = ri%2===0 ? "FFFFFF" : "F4F6F9";
    rowArr.slice(0,3).forEach((cell, ci) => {
      slide.addShape(pres.shapes.RECTANGLE, {
        x:cx[ci], y, w:cw[ci]-0.08, h:rh-0.06,
        fill:{color:rowBg}, line:{color:"E5E7EB",width:0.5}
      });
      txt(slide, String(cell||""), cx[ci]+0.1, y+0.04, cw[ci]-0.28, rh-0.14, {
        fontSize:12, color:ci===0?"111827":"444444", bold:ci===0, valign:"middle"
      });
    });
  });
}

// ─── 11. 2×2 MATRIX ────────────────────────────────────────────────────────────
function layout_matrix_2x2(pres, slide, d, p) {
  slide.background = { color: p.light };
  hdr(pres, slide, d.title, p);

  const items = (d.items || []).slice(0, 4);
  const cw = 4.56, ch = 2.1, gap = 0.15;
  const sy = 1.1;
  const bgColors = [p.accent, p.dark, p.dark, p.accent];

  // Axis labels
  if (d.x_label) txt(slide, d.x_label, 0.28, H-0.38, W-0.56, 0.32, {
    fontSize:10, color:"888888", fontFace:FONT_BODY, align:"center", italic:true
  });
  if (d.y_label) txt(slide, d.y_label, 0, sy, 0.28, ch*2+gap, {
    fontSize:10, color:"888888", fontFace:FONT_BODY, align:"center", italic:true, rotate:270
  });

  items.forEach((item, i) => {
    const col = i%2, row = Math.floor(i/2);
    const x = 0.28 + col*(cw+gap), y = sy + row*(ch+gap);
    slide.addShape(pres.shapes.RECTANGLE, { x, y, w:cw, h:ch, fill:{color:bgColors[i]}, shadow:makeShadow() });
    // Quadrant label
    txt(slide, item.quadrant||"", x+0.15, y+0.1, cw-0.3, 0.32, {
      fontSize:9, bold:true, color:"FFFFFF", fontFace:FONT_BODY, charSpacing:1
    });
    // Heading
    txt(slide, item.heading||"", x+0.15, y+0.45, cw-0.3, 0.48, {
      fontSize:14, bold:true, color:"FFFFFF", fontFace:FONT_TITLE, valign:"middle"
    });
    // Body
    txt(slide, item.body||"", x+0.15, y+0.98, cw-0.3, ch-1.1, {
      fontSize:11, color:"EEEEEE", valign:"top"
    });
  });
}

// ─── 12. CHART + INSIGHT ────────────────────────────────────────────────────────
function layout_chart_insight(pres, slide, d, p) {
  slide.background = { color: p.light };
  hdr(pres, slide, d.title, p);

  const bars = (d.bars || []).slice(0, 6);
  const maxVal = Math.max(...bars.map(b => Number(b.value)||0), 1);
  const unit = d.unit || "";

  // Chart area
  const cx = 0.35, cy = 1.25, cw = 5.5, ch = 3.95;
  const bw = (cw / bars.length) * 0.55;
  const bGap = (cw / bars.length) * 0.45;

  // Grid lines (subtle)
  [0.25, 0.5, 0.75].forEach(frac => {
    slide.addShape(pres.shapes.LINE, {
      x:cx, y:cy + ch*(1-frac), w:cw, h:0,
      line:{color:"EEEEEE",width:0.5}
    });
  });
  // Baseline
  slide.addShape(pres.shapes.LINE, { x:cx, y:cy+ch, w:cw, h:0, line:{color:"CCCCCC",width:1} });

  bars.forEach((b, i) => {
    const barH = (Number(b.value)||0) / maxVal * ch * 0.9;
    const x = cx + i*(bw+bGap) + bGap/2;
    const barColor = i%2===0 ? p.dark : p.accent;
    // Bar
    slide.addShape(pres.shapes.RECTANGLE, { x, y:cy+ch-barH, w:bw, h:barH, fill:{color:barColor}, shadow:makeShadow() });
    // Value label above bar
    txt(slide, String(b.value)+unit, x, cy+ch-barH-0.32, bw, 0.28, {
      fontSize:10, bold:true, color:p.dark, fontFace:FONT_BODY, align:"center"
    });
    // X-axis label
    txt(slide, b.label||"", x-bGap/4, cy+ch+0.06, bw+bGap/2, 0.28, {
      fontSize:9, color:"666666", fontFace:FONT_BODY, align:"center"
    });
  });

  // Right insight panel
  slide.addShape(pres.shapes.RECTANGLE, { x:6.05, y:1.2, w:3.72, h:H-1.38, fill:{color:p.dark}, shadow:makeShadow() });
  rect(slide, 6.05, 1.2, 3.72, 0.08, p.accent);
  txt(slide, "KEY INSIGHT", 6.2, 1.35, 3.42, 0.36, {
    fontSize:10, bold:true, color:p.accent, fontFace:FONT_BODY, charSpacing:1
  });
  txt(slide, d.insight||"", 6.2, 1.82, 3.42, 2.1, {
    fontSize:15, bold:true, color:"FFFFFF", fontFace:FONT_TITLE, valign:"top"
  });
  if (d.source) txt(slide, d.source||"", 6.2, H-0.52, 3.42, 0.38, {
    fontSize:9, color:"888888", fontFace:FONT_BODY, italic:true
  });
}

// ─── 13. DASHBOARD SCORECARD ────────────────────────────────────────────────────
function layout_dashboard_scorecard(pres, slide, d, p) {
  slide.background = { color: p.light };
  hdr(pres, slide, d.title, p);

  const metrics = (d.metrics || []).slice(0, 6);
  const cw = 2.95, ch = 1.98, gap = 0.13;
  const statusMap = { green:"16A34A", amber:"D97706", red:"DC2626", blue: p.accent };

  metrics.forEach((m, i) => {
    const col = i%3, row = Math.floor(i/3);
    const x = 0.28 + col*(cw+gap), y = 1.1 + row*(ch+gap);
    wCard(pres, slide, x, y, cw, ch);

    const sc = statusMap[m.status] || p.dark;
    // Status bar (top)
    rect(slide, x, y, cw, 0.09, sc);
    // Label
    txt(slide, m.label||"", x+0.12, y+0.18, cw-0.24, 0.38, {
      fontSize:11, color:"666666", fontFace:FONT_BODY
    });
    // Value (big)
    txt(slide, m.value||"", x+0.12, y+0.55, cw-0.24, 0.85, {
      fontSize:38, bold:true, color:p.dark, fontFace:FONT_TITLE
    });
    // Trend
    txt(slide, m.trend||"", x+0.12, y+1.42, cw-0.24, 0.32, {
      fontSize:12, bold:true, color:sc, fontFace:FONT_BODY
    });
    // Target
    if (m.target) txt(slide, m.target, x+0.12, y+1.65, cw-0.24, 0.26, {
      fontSize:10, color:"999999", fontFace:FONT_BODY
    });
  });
}

// ─── 14. ADVANTAGES LIST ────────────────────────────────────────────────────────
function layout_advantages_list(pres, slide, d, p) {
  slide.background = { color: p.light };
  hdr(pres, slide, d.title, p);

  const items = (d.advantages || []).slice(0, 5);
  const sy = 1.1, sh = H - sy - 0.15;

  // Left stat panel
  slide.addShape(pres.shapes.RECTANGLE, { x:0.28, y:sy, w:3.1, h:sh, fill:{color:p.dark}, shadow:makeShadow() });
  txt(slide, d.stat||"", 0.28, sy+0.4, 3.1, 1.4, {
    fontSize:60, bold:true, color:"FFFFFF", fontFace:FONT_TITLE, align:"center"
  });
  txt(slide, d.stat_label||"", 0.4, sy+1.88, 2.86, 0.45, {
    fontSize:13, bold:true, color:p.accent, fontFace:FONT_TITLE, align:"center"
  });
  txt(slide, d.stat_desc||"", 0.4, sy+2.42, 2.86, sh-2.58, {
    fontSize:11, color:"CCCCCC", fontFace:FONT_BODY, align:"center", valign:"top"
  });

  // Right advantages
  const rh = sh / items.length;
  items.forEach((item, i) => {
    const y = sy + i*rh;
    const bg = i%2===0 ? "FFFFFF" : "F4F6F9";
    wCard(pres, slide, 3.55, y, W-3.83, rh-0.07, bg);
    rect(slide, 3.55, y, 0.36, rh-0.07, i%2===0 ? p.accent : p.dark);
    txt(slide, item.heading||"", 4.02, y+0.09, 5.6, rh*0.42, {
      fontSize:13, bold:true, color:p.dark, fontFace:FONT_TITLE, valign:"middle"
    });
    txt(slide, item.body||"", 4.02, y+rh*0.46, 5.6, rh*0.46, {
      fontSize:11, color:"555555", valign:"top"
    });
  });
}

// ─── 15. ICON ROWS TRANSFORMATION ───────────────────────────────────────────────
function layout_icon_rows(pres, slide, d, p) {
  slide.background = { color: p.light };
  hdr(pres, slide, d.title, p);

  const rows = (d.rows || []).slice(0, 4);
  const sy = 1.1, rh = (H - sy - 0.15) / rows.length;

  rows.forEach((r, i) => {
    const y = sy + i*rh;
    const bg = i%2===0 ? "FFFFFF" : "F4F6F9";
    wCard(pres, slide, 0.28, y, W-0.56, rh-0.08, bg);

    const ic = i%2===0 ? p.accent : p.dark;
    // Icon circle
    oval(pres, slide, 0.28+0.38, y+rh/2-0.04, 0.3, ic);
    txt(slide, r.icon||String(i+1), 0.28+0.08, y+rh/2-0.34, 0.6, 0.6, {
      fontSize:13, bold:true, color:"FFFFFF", fontFace:FONT_TITLE, align:"center", valign:"middle", margin:0
    });
    // FROM text
    txt(slide, r.from||"", 0.88, y+0.1, 3.5, rh-0.2, {
      fontSize:12, color:"888888", fontFace:FONT_BODY, valign:"middle", italic:true
    });
    // Arrow
    txt(slide, "→", 4.5, y, 0.65, rh-0.08, {
      fontSize:20, color:ic, fontFace:FONT_TITLE, align:"center", valign:"middle"
    });
    // TO text
    txt(slide, r.to||"", 5.22, y+0.1, 4.35, rh-0.2, {
      fontSize:13, bold:true, color:p.dark, fontFace:FONT_TITLE, valign:"middle"
    });
  });
}

// ─── ROUTER ────────────────────────────────────────────────────────────────────
function renderSlide(pres, slide, slideData, palette) {
  const map = {
    four_pillars:             layout_four_pillars,
    process_flow:             layout_process_flow,
    icon_grid:                layout_icon_grid,
    two_column:               layout_two_column,
    capability_grid:          layout_capability_grid,
    current_to_future:        layout_current_to_future,
    numbered_deliverables:    layout_numbered_deliverables,
    timeline:                 layout_timeline,
    risks_mitigations:        layout_risks_mitigations,
    comparison_table:         layout_comparison_table,
    matrix_2x2:               layout_matrix_2x2,
    chart_insight:            layout_chart_insight,
    dashboard_scorecard:      layout_dashboard_scorecard,
    advantages_list:          layout_advantages_list,
    icon_rows:                layout_icon_rows,
    // Aliases for backward compat
    icon_rows_transformation: layout_icon_rows,
    two_column_contrast:      layout_two_column,
  };
  const fn = map[slideData.layout] || layout_two_column;
  fn(pres, slide, slideData, palette);
}

module.exports = { renderSlide };
