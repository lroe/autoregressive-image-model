// Drawing kit for the NVIDIA image-model explainer.
// Everything is authored in a 1920 x 1080 coordinate space.
// Palette: Catppuccin Mocha. Flat fills only: no gradients, glow, shadows, grain.

export const W = 1920;
export const H = 1080;

export const C = {
  bg: '#1E1E2E',        // Base
  mantle: '#181825',
  crust: '#11111B',
  fg: '#CDD6F4',        // Text
  muted: '#A6ADC8',     // Subtext0
  dim: '#7F849C',       // Overlay1
  faint: '#6C7086',     // Overlay0
  line: 'rgba(205,214,244,0.18)',
  lineStrong: 'rgba(205,214,244,0.40)',
  surface: '#313244',   // Surface0
  surface2: '#45475A',  // Surface1
  panel: '#2A2B3C',
  well: '#181825',      // Mantle
  current: '#585B70',   // Surface2
  red: '#F38BA8',
  maroon: '#EBA0AC',
  peach: '#FAB387',
  yellow: '#F9E2AF',
  green: '#A6E3A1',
  teal: '#94E2D5',
  sky: '#89DCEB',
  sapphire: '#74C7EC',
  blue: '#89B4FA',
  lavender: '#B4BEFE',
  mauve: '#CBA6F7',
  pink: '#F5C2E7',
  rosewater: '#F5E0DC',
  // semantic aliases
  purple: '#CBA6F7',
  cyan: '#89DCEB',
  orange: '#FAB387',
};

export const F = {
  display: "'Space Grotesk', 'Inter', system-ui, sans-serif",
  body: "'Inter', system-ui, sans-serif",
  hand: "'Caveat', 'Space Grotesk', cursive",
};

// ---- timing / easing -------------------------------------------------------

export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
export const easeInCubic = (t) => t * t * t;
export const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

export function spring(t) {
  const x = clamp(t);
  return 1 - Math.cos(x * Math.PI * 1.5) * Math.exp(-5.2 * x);
}

export function p(t, start, dur = 0.5) {
  return easeOutCubic(clamp((t - start) / dur));
}
export function pe(t, start, dur = 0.5) {
  return easeOutExpo(clamp((t - start) / dur));
}
export function pin(t, start, end, fin = 0.4, fout = 0.4) {
  const a = p(t, start, fin);
  const b = 1 - p(t, end - fout, fout);
  return Math.min(a, b);
}

export function enter(t, start, dur = 0.55, dx = 0, dy = 16) {
  const q = spring(clamp((t - start) / dur));
  const a = p(t, start, dur * 0.72);
  return { a, dx: dx * (1 - q), dy: dy * (1 - q), s: 0.985 + 0.015 * q, q };
}

export function away(t, start, dur = 0.35) {
  return 1 - easeInCubic(clamp((t - start) / dur));
}

// ---- type ------------------------------------------------------------------

export function setFont(ctx, size, weight = 500, family = F.display) {
  ctx.font = `${weight} ${size}px ${family}`;
}

export function measure(ctx, str, size, weight = 500, family = F.display, ls = 0) {
  setFont(ctx, size, weight, family);
  const m = ctx.measureText(str).width;
  return m + Math.max(0, str.length - 1) * ls;
}

export function text(ctx, str, x, y, o = {}) {
  const {
    size = 44, weight = 500, family = F.display, color = C.fg, align = 'left',
    baseline = 'alphabetic', alpha = 1, ls = 0, maxWidth, italic = false,
  } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = color;
  setFont(ctx, size, weight, family);
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${ls}px`;
  if (italic) {
    ctx.translate(x, y);
    ctx.transform(1, 0, -0.16, 1, 0, 0);
    ctx.fillText(str, 0, 0);
  } else if (maxWidth) {
    ctx.fillText(str, x, y, maxWidth);
  } else {
    ctx.fillText(str, x, y);
  }
  ctx.restore();
}

export function wrap(ctx, str, size, maxWidth, weight = 450, family = F.body) {
  setFont(ctx, size, weight, family);
  const words = str.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    const test = cur ? cur + ' ' + w : w;
    if (ctx.measureText(test).width > maxWidth && cur) {
      lines.push(cur);
      cur = w;
    } else cur = test;
  }
  if (cur) lines.push(cur);
  return lines;
}

export function paragraph(ctx, str, x, y, maxWidth, o = {}) {
  const { size = 40, lh = 1.38, weight = 450, family = F.body, color = C.fg, alpha = 1, align = 'left' } = o;
  const lines = wrap(ctx, str, size, maxWidth, weight, family);
  lines.forEach((line, i) => {
    text(ctx, line, x, y + i * size * lh, { size, weight, family, color, alpha, align });
  });
  return lines.length * size * lh;
}

// ---- surfaces --------------------------------------------------------------

export function rr(ctx, x, y, w, h, r = 18) {
  const rad = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function card(ctx, x, y, w, h, o = {}) {
  const {
    fill = C.surface, stroke = 'rgba(205,214,244,0.16)', lw = 1.6, r = 18,
    alpha = 1, accent = null, accentW = 4, dash = null, rot = 0,
  } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x + w / 2, y + h / 2);
  if (rot) ctx.rotate(rot);
  ctx.translate(-w / 2, -h / 2);
  rr(ctx, 0, 0, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    if (dash) ctx.setLineDash(dash);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  if (accent) {
    ctx.save();
    rr(ctx, 0, 0, w, h, r);
    ctx.clip();
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, w, accentW);
    ctx.restore();
  }
  ctx.restore();
}

export function pill(ctx, x, y, label, o = {}) {
  const {
    size = 34, weight = 500, family = F.display, color = C.fg, bg = C.current,
    padX = 20, padY = 10, alpha = 1, stroke = null, ls = 0.2, h = null,
    align = 'left',
  } = o;
  const tw = measure(ctx, label, size, weight, family, ls);
  const height = h ?? size + padY * 2;
  const width = tw + padX * 2;
  const x0 = align === 'center' ? x - width / 2 : align === 'right' ? x - width : x;
  const y0 = y - height / 2;
  card(ctx, x0, y0, width, height, { fill: bg, stroke, r: height / 2, alpha });
  text(ctx, label, x0 + width / 2, y0 + height / 2 + size * 0.02, {
    size, weight, family, color, align: 'center', baseline: 'middle', alpha, ls,
  });
  return { w: width, h: height, x: x0, y: y0 };
}

export function sourceTag(ctx, label, x, y, o = {}) {
  const { alpha = 1, align = 'left', color = C.dim } = o;
  text(ctx, label, x, y, { size: 36, weight: 400, family: F.body, color, alpha, align, ls: 0.1 });
}

// ---- lines -----------------------------------------------------------------

function noise1(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x) - 0.5;
}

export function pathLen(pts) {
  let d = 0;
  for (let i = 1; i < pts.length; i++) d += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return d;
}

export function strokePath(ctx, pts, o = {}) {
  const {
    color = C.fg, width = 3, alpha = 1, progress = 1, dash = null, cap = 'round',
    rough = 0.55, close = false, fill = null, join = 'round',
  } = o;
  if (alpha <= 0.001 || progress <= 0 || pts.length < 2) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.lineCap = cap;
  ctx.lineJoin = join;
  ctx.lineWidth = width;

  const draw = [];
  for (let i = 0; i < pts.length; i++) {
    const [x, y] = pts[i];
    if (i === 0 || i === pts.length - 1 || rough === 0) draw.push([x, y]);
    else draw.push([x + noise1(x * 0.31 + y) * rough, y + noise1(y * 0.27 - x) * rough]);
  }

  const total = pathLen(draw);
  const lim = total * clamp(progress);
  ctx.beginPath();
  let acc = 0;
  for (let i = 0; i < draw.length; i++) {
    if (i === 0) {
      ctx.moveTo(draw[0][0], draw[0][1]);
      continue;
    }
    const seg = Math.hypot(draw[i][0] - draw[i - 1][0], draw[i][1] - draw[i - 1][1]);
    if (acc + seg >= lim) {
      const f = seg < 1e-5 ? 0 : (lim - acc) / seg;
      ctx.lineTo(lerp(draw[i - 1][0], draw[i][0], f), lerp(draw[i - 1][1], draw[i][1], f));
      break;
    }
    ctx.lineTo(draw[i][0], draw[i][1]);
    acc += seg;
  }
  if (fill) {
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (dash) ctx.setLineDash(dash);
  ctx.strokeStyle = color;
  ctx.stroke();
  ctx.restore();
}

export function line(ctx, x1, y1, x2, y2, o = {}) {
  strokePath(ctx, [[x1, y1], [x2, y2]], o);
}

export function arrow(ctx, x1, y1, x2, y2, o = {}) {
  const {
    color = C.fg, width = 3, alpha = 1, progress = 1, head = 15, headA = 0.65,
    dashed = false, curve = 0, rough = 0.2,
  } = o;
  if (alpha <= 0.001 || progress <= 0.001) return;
  const q = easeOutCubic(clamp(progress));
  let mx = (x1 + x2) / 2;
  let my = (y1 + y2) / 2;
  if (curve) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    mx += (-dy / len) * curve;
    my += (dx / len) * curve;
  }
  const l1 = Math.hypot(mx - x1, my - y1);
  const l2 = Math.hypot(x2 - mx, y2 - my);
  const total = l1 + l2;
  const lim = total * q;
  let ex = x2;
  let ey = y2;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  if (lim <= l1) {
    const f = l1 < 1e-5 ? 0 : lim / l1;
    ex = lerp(x1, mx, f);
    ey = lerp(y1, my, f);
    ctx.quadraticCurveTo(lerp(x1, mx, f * 0.55), lerp(y1, my, f * 0.55), ex, ey);
  } else {
    ctx.quadraticCurveTo(mx, my, x2, y2);
    const f = l2 < 1e-5 ? 0 : (lim - l1) / l2;
    ex = lerp(mx, x2, f);
    ey = lerp(my, y2, f);
    if (f < 1) {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(mx, my, ex, ey);
    }
  }
  if (dashed) ctx.setLineDash([10, 10]);
  ctx.stroke();
  ctx.setLineDash([]);
  if (q > 0.92 && head > 0) {
    const ang = Math.atan2(ey - my, ex - mx);
    ctx.translate(ex, ey);
    ctx.rotate(ang);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-head, -head * headA);
    ctx.lineTo(-head * 0.72, 0);
    ctx.lineTo(-head, head * headA);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function underline(ctx, x, y, w, o = {}) {
  const { color = C.mauve, width = 5, alpha = 1, progress = 1 } = o;
  if (alpha <= 0.001) return;
  const q = clamp(progress);
  const mid = x + w / 2;
  strokePath(ctx, [[x, y], [mid, y - 2], [x + w, y + 1]], { color, width, alpha, progress: q, rough: 1.0 });
  if (q > 0.5) strokePath(ctx, [[x + 6, y + 5], [mid, y + 4], [x + w - 10, y + 6]], {
    color, width: width * 0.5, alpha: alpha * 0.42 * ((q - 0.5) * 2), progress: (q - 0.5) * 2, rough: 1.3,
  });
}

export function bracket(ctx, x1, x2, y, o = {}) {
  const { color = C.muted, width = 2, alpha = 1, tick = 12, progress = 1 } = o;
  const pts = [[x1, y - tick / 2], [x1, y], [x2, y], [x2, y - tick / 2]];
  strokePath(ctx, pts, { color, width, alpha, progress, rough: 0.3 });
}

export function leader(ctx, x1, y1, x2, y2, o = {}) {
  const { color = C.faint, width = 1.6, alpha = 1, dot = 3, progress = 1 } = o;
  line(ctx, x1, y1, x2, y2, { color, width, alpha: alpha * 0.9, progress, rough: 0.2 });
  if (progress > 0.9) {
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x1, y1, dot, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// ---- icons -----------------------------------------------------------------

export function icon(ctx, name, x, y, size, o = {}) {
  const {
    color = C.fg, alpha = 1, width = 3.4, progress = 1, fill = null, accent = null,
  } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 100, size / 100);
  ctx.globalAlpha *= alpha;
  const st = (pts, opt = {}) => strokePath(ctx, pts, {
    color, width: width * 1, alpha: 1, progress, rough: 0.5, ...opt,
  });
  const ball = (cx, cy, r, c = color, a = 1) => {
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  switch (name) {
    case 'eye': {
      ctx.beginPath();
      ctx.moveTo(6, 50);
      ctx.quadraticCurveTo(50, 12, 94, 50);
      ctx.quadraticCurveTo(50, 88, 6, 50);
      ctx.closePath();
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      st([[6, 50], [50, 14], [94, 50], [50, 86], [6, 50]]);
      ball(50, 50, 15, accent || color);
      ball(54, 45, 4.5, C.bg, 0.9);
      break;
    }
    case 'image': {
      rr(ctx, 6, 12, 88, 76, 10);
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
      st([[14, 76], [36, 48], [54, 68], [68, 54], [86, 76]]);
      ball(68, 32, 5.5, accent || color);
      break;
    }
    case 'grid': {
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          rr(ctx, 8 + i * 22, 8 + j * 22, 17, 17, 3);
          ctx.strokeStyle = color;
          ctx.lineWidth = width * 0.8;
          ctx.globalAlpha *= 0.9;
          ctx.stroke();
        }
      }
      break;
    }
    case 'text': {
      st([[14, 28], [86, 28]]);
      st([[14, 50], [75, 50]]);
      st([[14, 72], [58, 72]]);
      break;
    }
    case 'brain': {
      st([[30, 78], [20, 66], [22, 52], [14, 40], [26, 30], [40, 32], [48, 20], [62, 24], [70, 32], [84, 34], [88, 48], [82, 60], [84, 74], [70, 80], [58, 76], [46, 84], [34, 80], [30, 78]], { rough: 1.2 });
      st([[38, 44], [46, 52], [40, 62]], { width: width * 0.75, alpha: 0.8 });
      st([[56, 38], [52, 50], [62, 56], [56, 68]], { width: width * 0.75, alpha: 0.8 });
      st([[68, 44], [74, 56], [68, 68]], { width: width * 0.75, alpha: 0.8 });
      break;
    }
    case 'layers': {
      for (let k = 0; k < 3; k++) {
        const yy = 26 + k * 20;
        st([[50, yy], [86, yy + 14], [50, yy + 28], [14, yy + 14], [50, yy]], { width: width * 0.9 });
      }
      break;
    }
    case 'stack': {
      st([[24, 12], [76, 12], [76, 88], [24, 88], [24, 12]]);
      for (let k = 1; k < 6; k++) st([[24, 12 + k * 12.6], [76, 12 + k * 12.6]], { width: width * 0.55, alpha: 0.55 });
      break;
    }
    case 'person': {
      ball(50, 26, 12, fill || color);
      st([[50, 38], [50, 68]], { width: width * 1.1 });
      st([[50, 46], [32, 58]]);
      st([[50, 46], [68, 58]]);
      st([[50, 68], [36, 92]]);
      st([[50, 68], [64, 92]]);
      break;
    }
    case 'people': {
      ball(36, 30, 10, fill || color);
      st([[36, 40], [36, 64]], { width: width * 1.05 });
      st([[36, 47], [22, 57]]);
      st([[36, 47], [50, 57]]);
      st([[36, 64], [26, 88]]);
      st([[36, 64], [46, 88]]);
      ball(66, 34, 10, fill || color);
      st([[66, 44], [66, 68]], { width: width * 1.05 });
      st([[66, 51], [52, 61]]);
      st([[66, 51], [80, 61]]);
      st([[66, 68], [56, 92]]);
      st([[66, 68], [76, 92]]);
      break;
    }
    case 'chip': {
      rr(ctx, 22, 22, 56, 56, 6);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
      rr(ctx, 38, 38, 24, 24, 3);
      ctx.strokeStyle = accent || color;
      ctx.lineWidth = width * 0.8;
      ctx.stroke();
      for (let k = 0; k < 3; k++) {
        st([[22 + k * 18, 22], [22 + k * 18, 12]], { width: width * 0.7 });
        st([[22 + k * 18, 78], [22 + k * 18, 88]], { width: width * 0.7 });
        st([[22, 22 + k * 18], [12, 22 + k * 18]], { width: width * 0.7 });
        st([[78, 22 + k * 18], [88, 22 + k * 18]], { width: width * 0.7 });
      }
      break;
    }
    case 'lock': {
      rr(ctx, 18, 46, 64, 42, 8);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
      st([[34, 46], [34, 30], [42, 18], [58, 18], [66, 30], [66, 46]]);
      ball(50, 66, 5, accent || color);
      break;
    }
    case 'check': {
      st([[18, 52], [40, 74], [82, 26]], { width: width * 1.5, color: accent || color });
      break;
    }
    case 'cross': {
      st([[26, 26], [74, 74]], { color: accent || color });
      st([[74, 26], [26, 74]], { color: accent || color });
      break;
    }
    case 'clock': {
      ctx.beginPath();
      ctx.arc(50, 50, 38, 0, Math.PI * 2);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
      st([[50, 50], [50, 28]], { width: width * 1.1 });
      st([[50, 50], [66, 60]], { width: width * 1.1 });
      break;
    }
    case 'alert': {
      st([[50, 12], [92, 86], [8, 86], [50, 12]]);
      st([[50, 38], [50, 62]], { width: width * 1.2 });
      ball(50, 74, 3.5, accent || color);
      break;
    }
    case 'download': {
      st([[50, 10], [50, 62]], { width: width * 1.1 });
      st([[30, 44], [50, 64], [70, 44]], { width: width * 1.1 });
      st([[16, 72], [16, 88], [84, 88], [84, 72]]);
      break;
    }
    case 'camera': {
      rr(ctx, 10, 30, 80, 54, 8);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
      rr(ctx, 32, 20, 18, 12, 3);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(50, 57, 16, 0, Math.PI * 2);
      ctx.strokeStyle = accent || color;
      ctx.lineWidth = width;
      ctx.stroke();
      ball(78, 42, 3.5, accent || color);
      break;
    }
    case 'dice': {
      rr(ctx, 16, 16, 68, 68, 12);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
      for (const [cx, cy] of [[34, 34], [66, 34], [50, 50], [34, 66], [66, 66]]) {
        ball(cx, cy, 4.5, accent || color);
      }
      break;
    }
    case 'building': {
      st([[18, 90], [18, 24], [82, 24], [82, 90], [18, 90]]);
      st([[38, 90], [38, 68], [62, 68], [62, 90]]);
      for (let j = 0; j < 3; j++) {
        st([[28, 38 + j * 12], [38, 38 + j * 12]], { width: width * 0.55 });
        st([[62, 38 + j * 12], [72, 38 + j * 12]], { width: width * 0.55 });
      }
      break;
    }
    case 'hospital': {
      rr(ctx, 14, 26, 72, 64, 6);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
      st([[50, 40], [50, 66]], { width: width * 1.1, color: accent || C.red });
      st([[38, 50], [62, 50]], { width: width * 1.1, color: accent || C.red });
      st([[42, 90], [42, 74], [58, 74], [58, 90]]);
      break;
    }
    case 'bolt': {
      st([[54, 8], [30, 54], [48, 54], [40, 92], [70, 42], [52, 42], [54, 8]], { width: width * 1.1, fill: fill || null });
      break;
    }
    case 'target': {
      ctx.beginPath();
      ctx.arc(50, 50, 38, 0, Math.PI * 2);
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
      ctx.beginPath();
      ctx.arc(50, 50, 22, 0, Math.PI * 2);
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
      ball(50, 50, 7, accent || color);
      break;
    }
    case 'tag': {
      st([[14, 22], [58, 22], [88, 50], [58, 78], [14, 78], [14, 22]], { width: width * 0.95 });
      ball(34, 50, 5.5, accent || color);
      break;
    }
    case 'search': {
      ctx.beginPath(); ctx.arc(44, 44, 27, 0, Math.PI * 2); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
      st([[64, 64], [86, 86]], { width: width * 1.1 });
      break;
    }
    case 'speech': {
      st([[12, 20], [88, 20], [88, 64], [54, 64], [40, 82], [40, 64], [12, 64], [12, 20]]);
      st([[28, 38], [72, 38]], { width: width * 0.55, alpha: 0.7 });
      st([[28, 50], [58, 50]], { width: width * 0.55, alpha: 0.7 });
      break;
    }
    default: {
      ctx.beginPath();
      ctx.arc(50, 50, 34, 0, Math.PI * 2);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function numberedChip(ctx, x, y, n, o = {}) {
  const { color = C.mauve, size = 46, alpha = 1, filled = false } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.beginPath();
  ctx.arc(x, y, size / 2, 0, Math.PI * 2);
  if (filled) {
    ctx.fillStyle = color;
    ctx.fill();
  } else {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }
  text(ctx, String(n), x, y + 1, {
    size: size * 0.48, weight: 600, align: 'center', baseline: 'middle',
    color: filled ? C.bg : color,
  });
  ctx.restore();
}

export function hbar(ctx, x, y, w, h, frac, o = {}) {
  const {
    color = C.mauve, alpha = 1, bg = 'rgba(205,214,244,0.08)', r = 6, label = null,
    value = null, labelSize = 36, valueSize = 40, valueColor = null, baseline = false,
  } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  rr(ctx, x, y, w, h, r);
  ctx.fillStyle = bg;
  ctx.fill();
  const ww = Math.max(h, w * clamp(frac));
  rr(ctx, x, y, ww, h, r);
  ctx.fillStyle = color;
  ctx.fill();
  if (label) {
    text(ctx, label, x - 20, y + h / 2 + 1, { size: labelSize, align: 'right', baseline: 'middle', color: C.fg });
  }
  if (value !== null) {
    text(ctx, value, x + ww + 18, y + h / 2 + 1, { size: valueSize, weight: 600, baseline: 'middle', color: valueColor || color });
  }
  if (baseline) {
    ctx.strokeStyle = 'rgba(205,214,244,0.22)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x - 1, y - 6);
    ctx.lineTo(x - 1, y + h + 6);
    ctx.stroke();
  }
  ctx.restore();
}

export function count(ctx, value, o = {}) {
  const {
    x = 0, y = 0, size = 150, weight = 500, color = C.fg, decimals = 0, alpha = 1,
    suffix = '', prefix = '', align = 'left', family = F.display, ls = -2,
  } = o;
  const str = prefix + Number(value).toLocaleString('en-US', {
    minimumFractionDigits: decimals, maximumFractionDigits: decimals,
  }) + suffix;
  text(ctx, str, x, y, { size, weight, family, color, alpha, align, ls });
}

export function progressLine(ctx, x, y, w, value, o = {}) {
  const { color = C.mauve, alpha = 1, h = 6, bg = 'rgba(205,214,244,0.10)' } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  rr(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = bg;
  ctx.fill();
  rr(ctx, x, y, w * clamp(value), h, h / 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

// ---- pictures --------------------------------------------------------------

// Flat, hand-drawn cat portrait. It is the recurring "picture" motif.
export function makeCatCanvas(variant = 0) {
  const S = 512;
  const c = document.createElement('canvas');
  c.width = S; c.height = S;
  const g = c.getContext('2d');
  const palettes = [
    { bg: '#313244', disc: '#45475A', fur: '#CBA6F7', dark: '#B4BEFE', inner: '#F5C2E7', eye: '#F9E2AF', pupil: '#1E1E2E', nose: '#F5C2E7', collar: '#A6E3A1' },
    { bg: '#313244', disc: '#45475A', fur: '#FAB387', dark: '#EBA0AC', inner: '#F5C2E7', eye: '#89DCEB', pupil: '#1E1E2E', nose: '#F38BA8', collar: '#89B4FA' },
    { bg: '#313244', disc: '#45475A', fur: '#89B4FA', dark: '#B4BEFE', inner: '#F5C2E7', eye: '#F9E2AF', pupil: '#1E1E2E', nose: '#F5C2E7', collar: '#A6E3A1' },
  ];
  const P = palettes[variant % palettes.length];

  // Flat backdrop + disc (no gradient, no shadow).
  g.fillStyle = P.bg;
  g.fillRect(0, 0, S, S);
  g.fillStyle = P.disc;
  g.beginPath();
  g.arc(S * 0.5, S * 0.52, S * 0.36, 0, Math.PI * 2);
  g.fill();

  const cx = S * 0.5;
  const cy = S * 0.54;
  const fur = P.fur;
  const dark = P.dark;

  // Ears (behind the head).
  g.fillStyle = fur;
  g.beginPath();
  g.moveTo(cx - 142, cy - 72);
  g.lineTo(cx - 118, cy - 208);
  g.lineTo(cx - 38, cy - 128);
  g.closePath();
  g.fill();
  g.beginPath();
  g.moveTo(cx + 142, cy - 72);
  g.lineTo(cx + 118, cy - 208);
  g.lineTo(cx + 38, cy - 128);
  g.closePath();
  g.fill();
  g.fillStyle = P.inner;
  g.beginPath();
  g.moveTo(cx - 124, cy - 98);
  g.lineTo(cx - 114, cy - 176);
  g.lineTo(cx - 68, cy - 126);
  g.closePath();
  g.fill();
  g.beginPath();
  g.moveTo(cx + 124, cy - 98);
  g.lineTo(cx + 114, cy - 176);
  g.lineTo(cx + 68, cy - 126);
  g.closePath();
  g.fill();

  // Head.
  g.fillStyle = fur;
  g.beginPath();
  g.ellipse(cx, cy, 156, 140, 0, 0, Math.PI * 2);
  g.fill();

  // Forehead stripes.
  g.strokeStyle = dark;
  g.lineWidth = 10;
  g.lineCap = 'round';
  for (const [x1, y1, x2, y2] of [
    [cx - 34, cy - 120, cx - 22, cy - 80],
    [cx, cy - 132, cx, cy - 86],
    [cx + 34, cy - 120, cx + 22, cy - 80],
  ]) {
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x2, y2);
    g.stroke();
  }
  // Cheek stripes.
  g.lineWidth = 7;
  for (const s of [-1, 1]) {
    for (let k = 0; k < 2; k++) {
      g.beginPath();
      g.moveTo(cx + s * (112 + k * 10), cy + 28 + k * 22);
      g.lineTo(cx + s * (142 + k * 10), cy + 22 + k * 22);
      g.stroke();
    }
  }

  // Eyes.
  for (const s of [-1, 1]) {
    g.fillStyle = P.eye;
    g.beginPath();
    g.ellipse(cx + s * 62, cy + 4, 28, 34, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = P.pupil;
    g.beginPath();
    g.ellipse(cx + s * 62, cy + 4, 8, 26, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#CDD6F4';
    g.beginPath();
    g.arc(cx + s * 62 - 10, cy - 8, 5.5, 0, Math.PI * 2);
    g.fill();
  }

  // Nose.
  g.fillStyle = P.nose;
  g.beginPath();
  g.moveTo(cx, cy + 50);
  g.lineTo(cx - 13, cy + 66);
  g.lineTo(cx + 13, cy + 66);
  g.closePath();
  g.fill();

  // Mouth.
  g.strokeStyle = P.pupil;
  g.lineWidth = 5;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(cx, cy + 66);
  g.lineTo(cx, cy + 78);
  g.stroke();
  g.beginPath();
  g.arc(cx - 20, cy + 78, 20, 0, Math.PI * 0.9);
  g.stroke();
  g.beginPath();
  g.arc(cx + 20, cy + 78, 20, Math.PI * 0.1, Math.PI);
  g.stroke();

  // Whiskers.
  g.strokeStyle = '#CDD6F4';
  g.lineWidth = 4;
  g.globalAlpha = 0.9;
  for (const s of [-1, 1]) {
    for (let k = 0; k < 3; k++) {
      g.beginPath();
      g.moveTo(cx + s * 86, cy + 54 + k * 10);
      g.lineTo(cx + s * 178, cy + 34 + k * 22);
      g.stroke();
    }
  }
  g.globalAlpha = 1;

  // Collar + bell.
  g.strokeStyle = P.collar;
  g.lineWidth = 14;
  g.beginPath();
  g.arc(cx, cy + 130, 92, Math.PI * 0.18, Math.PI * 0.82);
  g.stroke();
  g.fillStyle = '#F9E2AF';
  g.beginPath();
  g.arc(cx, cy + 196, 13, 0, Math.PI * 2);
  g.fill();

  return c;
}

export const CAT_A = makeCatCanvas(0);
export const CAT_B = makeCatCanvas(1);
export const CAT_C = makeCatCanvas(2);

// Low-resolution copy for the diffusion coarse-to-fine strip.
export function pixelCopy(src, size) {
  const c = document.createElement('canvas');
  c.width = size; c.height = size;
  const g = c.getContext('2d');
  g.imageSmoothingEnabled = false;
  g.drawImage(src, 0, 0, size, size);
  return c;
}

export const CAT_STEPS = [
  pixelCopy(CAT_A, 8),
  pixelCopy(CAT_A, 16),
  pixelCopy(CAT_A, 28),
  pixelCopy(CAT_A, 48),
  pixelCopy(CAT_A, 96),
  CAT_A,
];

// Deterministic static mosaic. It only lives inside a TV/picture frame.
export function makeNoiseCanvas() {
  const n = 32;
  const c = document.createElement('canvas');
  c.width = n; c.height = n;
  const g = c.getContext('2d');
  const palette = [
    '#181825', '#181825', '#1E1E2E', '#1E1E2E', '#313244', '#313244', '#313244',
    '#45475A', '#45475A', '#585B70', '#6C7086',
    '#CBA6F7', '#89DCEB', '#F9E2AF', '#F5C2E7', '#A6E3A1',
  ];
  let s = 20260214;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      s = (s * 1664525 + 1013904223) >>> 0;
      const v = s / 4294967296;
      g.fillStyle = palette[Math.floor(v * palette.length)];
      g.fillRect(x, y, 1, 1);
    }
  }
  return c;
}

export const NOISE = makeNoiseCanvas();

export function drawPicture(ctx, img, x, y, w, h, o = {}) {
  const { alpha = 1, radius = 18, dim = 0, border = true, borderColor = 'rgba(205,214,244,0.18)', fit = 'cover', pixelated = false } = o;
  if (alpha <= 0.001 || !img) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  rr(ctx, x, y, w, h, radius);
  ctx.clip();
  const iw = img.width || 512;
  const ih = img.height || 512;
  let sx = 0, sy = 0, sw = iw, sh = ih;
  let dw = w;
  let dh = h;
  if (fit === 'cover') {
    const s = Math.max(w / iw, h / ih);
    sw = w / s; sh = h / s;
    sx = (iw - sw) / 2; sy = (ih - sh) / 2;
  } else if (fit === 'contain') {
    const s = Math.min(w / iw, h / ih);
    dw = iw * s; dh = ih * s;
  }
  const dx = x + (w - dw) / 2;
  const dy = y + (h - dh) / 2;
  ctx.imageSmoothingEnabled = !pixelated;
  ctx.imageSmoothingQuality = pixelated ? 'low' : 'high';
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  if (dim > 0) {
    ctx.fillStyle = `rgba(24,24,37,${dim})`;
    ctx.fillRect(x, y, w, h);
  }
  ctx.restore();
  if (border) {
    ctx.save();
    ctx.globalAlpha *= alpha;
    rr(ctx, x, y, w, h, radius);
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }
}

// A grid of tiles that reveals an image in reading order.
export function tileGrid(ctx, img, x, y, w, h, o = {}) {
  const {
    alpha = 1, reveal = 1, rows = 64, cols = 64, grid = true, gridAlpha = 0.16,
    highlight = null, radius = 18, dim = 0, border = true,
    borderColor = 'rgba(205,214,244,0.20)', well = C.well, tint = null, tintAlpha = 0.4,
    cursor = false,
  } = o;
  if (alpha <= 0.001) return;
  const q = clamp(reveal);
  const total = rows * cols;
  const shown = q * total;
  const fullRows = Math.floor(shown / cols);
  const part = shown - fullRows * cols;
  const cw = w / cols;
  const ch = h / rows;

  ctx.save();
  ctx.globalAlpha *= alpha;
  rr(ctx, x, y, w, h, radius);
  ctx.clip();
  ctx.fillStyle = well;
  ctx.fillRect(x, y, w, h);

  if (img) {
    // One clipped draw instead of one draw per row. This keeps the reveal
    // cheap at 2K while preserving the reading-order wipe.
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, fullRows * ch);
    if (part > 0.01) ctx.rect(x, y + fullRows * ch, cw * part, ch);
    ctx.clip();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, img.width, img.height, x, y, w, h);
    ctx.restore();
  }

  if (tint) {
    ctx.fillStyle = tint;
    ctx.globalAlpha = alpha * tintAlpha;
    ctx.fillRect(x, y, w, fullRows * ch);
    if (part > 0.01) ctx.fillRect(x, y + fullRows * ch, cw * part, ch);
    ctx.globalAlpha = alpha;
  }

  if (grid && gridAlpha > 0) {
    ctx.strokeStyle = `rgba(205,214,244,${gridAlpha})`;
    ctx.lineWidth = Math.max(0.8, w / 900);
    ctx.beginPath();
    for (let i = 1; i < cols; i++) {
      ctx.moveTo(x + i * cw, y);
      ctx.lineTo(x + i * cw, y + h);
    }
    for (let j = 1; j < rows; j++) {
      ctx.moveTo(x, y + j * ch);
      ctx.lineTo(x + w, y + j * ch);
    }
    ctx.stroke();
  }

  if (highlight) {
    const [hi, hj] = highlight;
    ctx.strokeStyle = C.mauve;
    ctx.lineWidth = 3;
    ctx.strokeRect(x + hi * cw - 1, y + hj * ch - 1, cw + 2, ch + 2);
  }

  if (cursor && q > 0.001 && q < 0.999) {
    const ci = part > 0 ? Math.floor(part) : 0;
    const cj = Math.min(rows - 1, fullRows);
    ctx.strokeStyle = C.mauve;
    ctx.lineWidth = 2.4;
    ctx.strokeRect(x + ci * cw, y + cj * ch, cw, ch);
    ctx.fillStyle = 'rgba(203,166,247,0.18)';
    ctx.fillRect(x + ci * cw, y + cj * ch, cw, ch);
  }

  if (dim > 0) {
    ctx.fillStyle = `rgba(24,24,37,${dim})`;
    ctx.fillRect(x, y, w, h);
  }
  ctx.restore();

  if (border) {
    ctx.save();
    ctx.globalAlpha *= alpha;
    rr(ctx, x, y, w, h, radius);
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }
}

export function drawAstronautHorse(ctx, x, y, w, h, o = {}) {
  const { alpha = 1, broken = false, color = C.fg, dim = 0 } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  rr(ctx, x, y, w, h, 14);
  ctx.fillStyle = C.well;
  ctx.fill();
  ctx.save();
  rr(ctx, x, y, w, h, 14);
  ctx.clip();

  const sx = w / 320;
  const sy = h / 320;
  ctx.translate(x, y);
  ctx.scale(sx, sy);

  const j = broken ? 1 : 0;
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // ground
  ctx.strokeStyle = 'rgba(205,214,244,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(22, 282);
  ctx.lineTo(298, 282);
  ctx.stroke();

  ctx.strokeStyle = color;
  ctx.lineWidth = 4;

  // Horse body: a horizontal barrel.
  ctx.beginPath();
  ctx.ellipse(150, 196, 80, 42, -0.04, 0, Math.PI * 2);
  ctx.stroke();

  // Legs. Back pair, then front pair.
  const legs = [
    [104, 226, 96, 268, 84, 276],
    [120, 228, 114, 268, 104, 276],
    [202, 226, 212, 268, 202, 276],
    [216, 222, 230, 264, 238, 272],
  ];
  for (let i = 0; i < legs.length; i++) {
    const [x1, y1, x2, y2, x3, y3] = legs[i];
    const wob = broken && i === 2 ? 10 : 0;
    const wob2 = broken && i === 3 ? -7 : 0;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2 + wob, y2);
    ctx.lineTo(x3 + wob2, y3);
    ctx.stroke();
    // hoof
    ctx.beginPath();
    ctx.moveTo(x3 + wob2 - 7, y3);
    ctx.lineTo(x3 + wob2 + 3, y3);
    ctx.stroke();
  }

  // Neck, head, muzzle.
  ctx.beginPath();
  ctx.moveTo(210, 176);
  ctx.quadraticCurveTo(238, 154 + j * 3, 246, 128 + j * 4);
  ctx.lineTo(278, 132 + j * 5);
  ctx.quadraticCurveTo(258, 152, 230, 194);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(276, 122 + j * 4, 28, 17, 0.18 + j * 0.06, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(282, 108 + j * 4);
  ctx.lineTo(286, 90 + j * 4);
  ctx.lineTo(296, 106 + j * 4);
  ctx.stroke();
  // eye
  ctx.fillStyle = broken ? C.red : color;
  ctx.beginPath();
  ctx.arc(282, 120 + j * 4, 2.6, 0, Math.PI * 2);
  ctx.fill();
  // mane
  ctx.beginPath();
  ctx.moveTo(238, 128);
  ctx.quadraticCurveTo(224, 150, 226, 174);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(226, 134);
  ctx.lineTo(216, 146);
  ctx.stroke();
  // tail
  ctx.beginPath();
  ctx.moveTo(70, 188);
  ctx.quadraticCurveTo(38, 198, 44, 236);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(44, 236);
  ctx.quadraticCurveTo(52, 252, 38, 264);
  ctx.stroke();

  // Rider: upright torso, round helmet, one visible leg, one arm on the reins.
  const ax = 150;
  const ay = 150; // hips on the horse's back
  ctx.beginPath();
  ctx.moveTo(ax, ay);
  ctx.lineTo(ax, ay - 42);
  ctx.stroke();
  // helmet
  ctx.beginPath();
  ctx.arc(ax, ay - 62, 20, 0, Math.PI * 2);
  ctx.stroke();
  // visor
  ctx.beginPath();
  ctx.arc(ax + 4, ay - 62, 13, -0.8, 0.9);
  ctx.strokeStyle = broken ? C.red : C.sky;
  ctx.stroke();
  ctx.strokeStyle = color;
  // backpack
  ctx.strokeRect(ax - 28, ay - 42, 13, 28);
  // reins arm
  ctx.beginPath();
  ctx.moveTo(ax, ay - 32);
  ctx.lineTo(ax + 26, ay - 18 + (broken ? 8 : 0));
  ctx.lineTo(ax + 42, ay - 12);
  ctx.stroke();
  // reins
  ctx.beginPath();
  ctx.moveTo(ax + 42, ay - 12);
  ctx.quadraticCurveTo(230, 134, 254, 130 + j * 4);
  ctx.stroke();
  // thigh + lower leg down the horse's side
  ctx.beginPath();
  ctx.moveTo(ax + 4, ay);
  ctx.lineTo(ax + 32, ay + 18);
  ctx.lineTo(ax + 40, ay + 42);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(ax + 2, ay + 2);
  ctx.lineTo(ax + 22, ay + 26);
  ctx.lineTo(ax + 28, ay + 48);
  ctx.stroke();

  if (broken) {
    ctx.strokeStyle = C.red;
    ctx.lineWidth = 3;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.arc(ax, ay - 62, 27, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(276, 122 + j * 4, 38, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(216, 246, 28, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.restore();
  if (dim > 0) {
    ctx.fillStyle = `rgba(24,24,37,${dim})`;
    rr(ctx, x, y, w, h, 14);
    ctx.fill();
  }
  ctx.restore();
}

export function drawHospital(ctx, x, y, s, o = {}) {
  const { alpha = 1, color = C.muted } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y);
  ctx.scale(s / 100, s / 100);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  rr(ctx, 12, 30, 76, 62, 4);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(50, 44); ctx.lineTo(50, 70);
  ctx.moveTo(37, 57); ctx.lineTo(63, 57);
  ctx.strokeStyle = C.red;
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(40, 92); ctx.lineTo(40, 76); ctx.lineTo(60, 76); ctx.lineTo(60, 92);
  ctx.stroke();
  // windows
  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 2; j++) {
      ctx.strokeRect(20 + i * 44, 36 + j * 20, 12, 12);
    }
  }
  ctx.restore();
}

// ---- token / vector --------------------------------------------------------

export function vectorStrip(ctx, x, y, w, h, o = {}) {
  const { color = C.mauve, alpha = 1, seed = 1, cells = 8, gap = 2.2, accent = null } = o;
  if (alpha <= 0.001) return;
  const ch = (h - gap * (cells - 1)) / cells;
  ctx.save();
  ctx.globalAlpha *= alpha;
  for (let k = 0; k < cells; k++) {
    const v = Math.abs(Math.sin((seed * 12.9898 + k * 78.233) * 43758.5453) % 1);
    const a = 0.2 + v * 0.8;
    ctx.globalAlpha = alpha * a;
    ctx.fillStyle = accent && k === (seed % cells) ? accent : color;
    rr(ctx, x, y + k * (ch + gap), w, ch, Math.min(2.5, ch / 2));
    ctx.fill();
  }
  ctx.restore();
}

export function tokenChip(ctx, x, y, w, h, label, o = {}) {
  const { color = C.mauve, alpha = 1, selected = false, size = 34 } = o;
  card(ctx, x, y, w, h, {
    fill: selected ? 'rgba(203,166,247,0.16)' : C.surface,
    stroke: selected ? C.mauve : 'rgba(205,214,244,0.16)',
    r: 10, lw: selected ? 2.4 : 1.4, alpha,
  });
  text(ctx, label, x + w / 2, y + h / 2 + size * 0.02, {
    size, weight: 500, align: 'center', baseline: 'middle', color: selected ? C.mauve : C.muted, alpha,
  });
}

// ---- math ------------------------------------------------------------------

export function drawSphereCluster(ctx, cx, cy, r, count, o = {}) {
  const { alpha = 1, color = C.mauve, centerColor = C.yellow, ring = 3 } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  // center
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = centerColor;
  ctx.fill();
  ctx.strokeStyle = C.fg;
  ctx.lineWidth = ring;
  ctx.stroke();
  // surrounding
  const n = count;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const px = cx + Math.cos(a) * r * 2.05;
    const py = cy + Math.sin(a) * r * 2.05;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = 'rgba(205,214,244,0.7)';
    ctx.lineWidth = ring * 0.7;
    ctx.stroke();
  }
  ctx.restore();
}

export function drawLattice(ctx, x, y, w, h, o = {}) {
  const { alpha = 1, color = C.lavender, cols = 12, rows = 8, highlight = null } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  const dx = w / (cols - 1);
  const dy = h / (rows - 1);
  // thin lattice lanes
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha * 0.10;
  ctx.lineWidth = 1;
  for (let i = 0; i < cols; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * dx, y);
    ctx.lineTo(x + i * dx, y + h);
    ctx.stroke();
  }
  for (let j = 0; j < rows; j++) {
    ctx.beginPath();
    ctx.moveTo(x, y + j * dy);
    ctx.lineTo(x + w, y + j * dy);
    ctx.stroke();
  }
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const px = x + i * dx;
      const py = y + j * dy + (i % 2 ? dy * 0.18 : 0);
      const v = Math.abs(Math.sin(i * 2.1 + j * 3.7));
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha * (0.22 + v * 0.7);
      ctx.beginPath();
      ctx.arc(px, py, 3.2 + v * 2.0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  if (highlight) {
    const [hi, hj] = highlight;
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = C.yellow;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x + hi * dx, y + hj * dy + (hi % 2 ? dy * 0.18 : 0), 9, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

// ---- background ------------------------------------------------------------

let bgCache = null;
let bgKey = '';

function buildBg(pw, ph) {
  const c = document.createElement('canvas');
  c.width = pw; c.height = ph;
  const g = c.getContext('2d');
  g.fillStyle = C.bg;
  g.fillRect(0, 0, pw, ph);
  bgCache = c;
  bgKey = `${pw}x${ph}`;
}

// Flat Catppuccin Base fill, cached at the actual output pixel size.
export function backdrop(ctx) {
  const pw = ctx.canvas.width;
  const ph = ctx.canvas.height;
  const key = `${pw}x${ph}`;
  if (!bgCache || bgKey !== key) buildBg(pw, ph);
  ctx.save();
  ctx.globalAlpha = 1;
  ctx.drawImage(bgCache, 0, 0, W, H);
  ctx.restore();
}

export function vignette() {}
