import {
  W, H, C, F, text, measure, card, pill, icon, p, pe, enter, away, line, arrow,
  bracket, leader, underline, count, rr, clamp, lerp, easeInOut, easeOutCubic,
  tileGrid, drawPicture, sourceTag, numberedChip, CAT_A, CAT_STEPS, NOISE,
} from '../kit.js';
import { at, start, end } from '../data/timeline.js';

const q = {
  nvidia: at('nvidia put out', 1),
  draws: at('draws a picture', 1),
  chatgpt: at('chatgpt writes a sentence', 1),
  onePiece: at('one piece at a time', 1),
  fourThousand: at('more than four thousand', 1),
  singleImage: at('single image', 1),
  opposite: at('opposite of how stable diffusion', 2),
  diffusion: at('stable diffusion and most', 2),
  oldWay: at('old way finished', 2),
  newWay: at('new way any better', 2),
  home: at('run this thing at home', 2),
  read: at('i read', 3),
  modelPage: at('model page', 3),
  paper: at('its paper', 3),
  checked: at('checked the numbers', 3),
  surprised: at('two things surprised', 3),
  pureMath: at('pure math', 3),
  catch: at('a catch', 3),
  results: at('results table', 3),
};

// ---------------------------------------------------------------- hook: 4,096 pieces

const hook = {
  id: 'hook-bits',
  title: 'One piece at a time',
  start: 0,
  end: start(2),
  draw(ctx, t) {
    const reveal = clamp((t - 0.22) / 7.55);
    const n = Math.round(4096 * reveal);
    const picX = 590;
    const picY = 226;
    const picS = 600;

    // Base: a recessed well with the tile grid already in place.
    const gridA = 0.14 * (1 - 0.64 * p(t, 7.9, 1.2));
    tileGrid(ctx, CAT_A, picX, picY, picS, picS, {
      reveal,
      rows: 64,
      cols: 64,
      grid: true,
      gridAlpha: gridA,
      cursor: true,
      radius: 20,
      borderColor: 'rgba(205,214,244,0.18)',
    });

    // Finished frame gets a quiet mauve edge, no glow.
    const done = p(t, 8.0, 0.6);
    if (done > 0) {
      ctx.save();
      ctx.globalAlpha = done * 0.9;
      rr(ctx, picX + 1, picY + 1, picS - 2, picS - 2, 19);
      ctx.strokeStyle = C.mauve;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.restore();
    }

    // Counter, attached to the picture with one leader.
    const ca = p(t, 0.25, 0.45);
    leader(ctx, picX + picS + 12, 520, 1252, 520, {
      color: 'rgba(205,214,244,0.32)', width: 1.6, dot: 3, progress: p(t, 0.9, 0.55),
    });
    count(ctx, n, {
      x: 1278, y: 540, size: 142, weight: 500, color: C.mauve, alpha: ca, ls: -7,
    });
    const la = p(t, 0.8, 0.5);
    text(ctx, 'pieces', 1284, 604, {
      size: 48, weight: 400, family: F.body, color: C.muted, alpha: la,
    });

    // "single image" settles after the count finishes.
    const ia = p(t, q.singleImage - 0.15, 0.55);
    text(ctx, 'one image', 1284, 672, {
      size: 40, weight: 400, family: F.body, color: C.dim, alpha: ia,
    });

    // The moving frontier is the only light in the frame.
    if (t > q.onePiece - 0.15 && t < q.fourThousand + 0.4) {
      const qq = p(t, q.onePiece - 0.15, 0.45);
      const row = Math.min(63, Math.floor(reveal * 64));
      const col = Math.min(63, Math.floor((reveal * 64 - row) * 64));
      const cx = picX + (col + 0.5) * (picS / 64);
      const cy = picY + (row + 0.5) * (picS / 64);
      ctx.save();
      ctx.globalAlpha = qq * 0.9;
      ctx.strokeStyle = C.yellow;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 16 + Math.sin(t * 5) * 1.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  },
};

// ---------------------------------------------------------------- hook: opposite + questions

const opposite = {
  id: 'hook-opposite',
  title: 'The opposite, and three questions',
  start: start(2),
  end: start(3),
  hardCut: true,
  draw(ctx, t) {
    const dim = p(t, q.oldWay - 0.25, 0.55);
    const panelA = 1 - 0.58 * dim;

    // Left: diffusion as a coarse-to-fine strip. Empty slots at t=0.
    const stripX = 190;
    const stripY = 210;
    const fw = 150;
    const fh = 150;
    const frames = [NOISE, CAT_STEPS[1], CAT_STEPS[3]];
    frames.forEach((img, i) => {
      const y = stripY + i * (fh + 24);
      const ghost = 0.35 * p(t, 0.0, 0.4);
      if (ghost > 0) {
        card(ctx, stripX, y, fw, fh, {
          fill: C.well, stroke: 'rgba(205,214,244,0.20)', r: 12, dash: [8, 8], alpha: ghost,
        });
      }
      const a = p(t, q.opposite - 0.1 + i * 0.18, 0.45) * panelA;
      if (a <= 0) return;
      drawPicture(ctx, img, stripX, y, fw, fh, {
        alpha: a, radius: 12, borderColor: 'rgba(205,214,244,0.16)',
        fit: 'cover', pixelated: true,
      });
      text(ctx, String(i + 1), stripX + fw + 18, y + fh * 0.64, {
        size: 36, weight: 400, family: F.body, color: C.dim, alpha: a,
      });
    });
    text(ctx, 'diffusion', stripX, 170, {
      size: 44, weight: 500, color: C.sky, alpha: p(t, q.diffusion - 0.05, 0.5) * panelA,
    });

    // Right: the tile picture that remains fully drawn.
    const gx = 720;
    const gy = 160;
    const gs = 480;
    tileGrid(ctx, CAT_A, gx, gy, gs, gs, {
      reveal: 1, rows: 64, cols: 64, grid: true, gridAlpha: 0.065,
      radius: 20, alpha: panelA, borderColor: 'rgba(205,214,244,0.18)',
    });
    text(ctx, '4,096 pieces', gx + gs / 2, gy + gs + 52, {
      size: 42, weight: 500, color: C.mauve, align: 'center', alpha: p(t, 11.0, 0.5) * panelA,
    });
    text(ctx, 'one at a time', gx + gs / 2, gy + gs + 98, {
      size: 36, weight: 400, family: F.body, color: C.dim, align: 'center', alpha: p(t, 12.0, 0.5) * panelA,
    });

    // Three question cards.
    const cards = [
      { t: q.oldWay, text: 'Is the old way finished?' },
      { t: q.newWay, text: 'Is the new way better?' },
      { t: q.home, text: 'Can it run at home?' },
    ];
    cards.forEach((c, i) => {
      const e = enter(t, c.t - 0.05, 0.5, 0, 18);
      if (e.a <= 0) return;
      const x = 190 + i * 520;
      const y = 800;
      const w = 500;
      const h = 104;
      ctx.save();
      ctx.globalAlpha = e.a;
      ctx.translate(0, e.dy);
      card(ctx, x, y, w, h, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 16,
      });
      numberedChip(ctx, x + 46, y + h / 2, i + 1, { color: C.yellow, size: 44 });
      text(ctx, c.text, x + 82, y + h / 2 + 1, {
        size: 36, weight: 500, family: F.display, color: C.fg, baseline: 'middle',
      });
      ctx.restore();
    });
  },
};

// ---------------------------------------------------------------- read the page

const read = {
  id: 'hook-read',
  title: 'Two surprises in the source',
  start: start(3),
  end: start(4),
  draw(ctx, t) {
    const cardA = p(t, q.read - 0.2, 0.55);
    const cw = 780;
    const cx = 240;
    const cy = 150;
    card(ctx, cx, cy, cw, 780, {
      fill: C.surface, stroke: 'rgba(205,214,244,0.16)', r: 22,
      alpha: 0.35 + 0.65 * cardA, accent: C.mauve, accentW: 4,
    });

    // Two tabs: model page / paper.
    text(ctx, 'model page', cx + 44, cy + 76, {
      size: 40, weight: 500, color: C.fg, alpha: 0.55 + 0.45 * p(t, q.modelPage - 0.1, 0.5),
    });
    text(ctx, 'paper', cx + 330, cy + 76, {
      size: 40, weight: 500, color: C.fg, alpha: 0.55 + 0.45 * p(t, q.paper - 0.1, 0.5),
    });
    line(ctx, cx + 40, cy + 98, cx + cw - 40, cy + 98, {
      color: 'rgba(205,214,244,0.16)', width: 1.4, rough: 0.2,
    });

    // Abstract body copy, not readable content.
    const bars = [
      [0.86, 0.0], [0.72, 0.0], [0.91, 0.0], [0.63, 0.0],
      [0.82, 0.0], [0.55, 0.0], [0.77, 0.0], [0.68, 0.0],
    ];
    bars.forEach(([frac], i) => {
      const y = cy + 148 + i * 66;
      const a = cardA * 0.44;
      rr(ctx, cx + 44, y, (cw - 88) * frac, 14, 7);
      ctx.fillStyle = `rgba(166,173,200,${a})`;
      ctx.fill();
    });

    // "Checked the numbers" is a quiet scan, not a highlight.
    const scan = p(t, q.checked - 0.1, 0.85);
    if (scan > 0 && scan < 1) {
      const sy = cy + 154 + scan * 500;
      line(ctx, cx + 36, sy, cx + cw - 36, sy, {
        color: 'rgba(203,166,247,0.38)', width: 1.8, rough: 0, alpha: Math.sin(Math.PI * scan),
      });
    }

    // Two quiet tags. Empty geometry first.
    const tagX = 1100;
    const tagW = 640;
    const tags = [
      { y: 280, label: 'A number from pure math', color: C.lavender, icon: 'lattice' },
      { y: 482, label: 'A catch in the results table', color: C.red, icon: 'table' },
    ];
    tags.forEach((tag, i) => {
      const ghost = p(t, q.surprised - 0.2, 0.5) * (1 - p(t, i === 0 ? q.pureMath - 0.15 : q.catch - 0.15, 0.4));
      if (ghost > 0) {
        card(ctx, tagX, tag.y, tagW, 150, {
          fill: null, stroke: 'rgba(205,214,244,0.22)', r: 18, dash: [9, 9], alpha: ghost * 0.55,
        });
      }
      const fill = p(t, i === 0 ? q.pureMath - 0.1 : q.catch - 0.1, 0.55);
      if (fill <= 0) return;
      card(ctx, tagX, tag.y, tagW, 150, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 18, alpha: fill,
        accent: tag.color, accentW: 4,
      });
      // Icon: a tiny lattice or table, drawn flat.
      if (tag.icon === 'lattice') {
        for (let yy = 0; yy < 3; yy++) {
          for (let xx = 0; xx < 4; xx++) {
            ctx.fillStyle = tag.color;
            ctx.globalAlpha = fill * (0.35 + ((xx * 7 + yy * 3) % 5) * 0.12);
            ctx.beginPath();
            ctx.arc(tagX + 52 + xx * 17, tag.y + 55 + yy * 20, 4.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
      } else {
        ctx.save();
        ctx.globalAlpha = fill;
        rr(ctx, tagX + 32, tag.y + 40, 70, 70, 6);
        ctx.strokeStyle = 'rgba(205,214,244,0.6)';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(tagX + 32, tag.y + 64); ctx.lineTo(tagX + 102, tag.y + 64);
        ctx.moveTo(tagX + 32, tag.y + 86); ctx.lineTo(tagX + 102, tag.y + 86);
        ctx.moveTo(tagX + 56, tag.y + 40); ctx.lineTo(tagX + 56, tag.y + 110);
        ctx.strokeStyle = 'rgba(205,214,244,0.35)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.fillStyle = C.red;
        ctx.globalAlpha = fill * (0.8 + 0.2 * Math.sin(t * 3));
        ctx.fillRect(tagX + 58, tag.y + 66, 20, 18);
        ctx.restore();
      }
      text(ctx, tag.label, tagX + 132, tag.y + 88, {
        size: 36, weight: 500, family: F.body, color: C.fg, alpha: fill,
      });
    });
  },
};

export default [hook, opposite, read];
