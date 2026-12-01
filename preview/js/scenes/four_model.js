import {
  W, H, C, F, text, measure, card, pill, icon, p, pe, enter, away, line, arrow,
  bracket, leader, underline, count, rr, clamp, lerp, easeInOut, easeOutCubic,
  drawPicture, tileGrid, sourceTag, numberedChip, CAT_A, CAT_B, CAT_C,
  CAT_STEPS, NOISE,
} from '../kit.js';
import { at, start, end } from '../data/timeline.js';

const q = {
  joined: at('now nvidia has joined', 18),
  download: at('actually download', 18),
  oneNumber: at('one number inside', 18),
  wild: at('wild', 18),
  called: at('the model is called', 19),
  name: at('nemotron labs image', 19),
  thirtyB: at('thirty b', 19),
  a3b: at('a three b', 19),
  thirty: at('thirty billion parameters', 20),
  threeB: at('three billion', 20),
  moe: at('mixture of experts', 20),
  hospital: at('hospital', 20),
  hf: at('thirty three billion', 20),
  scratch: at("didn't start from scratch", 21),
  nano: at('nemotron three nano', 21),
  design: at('kept that design', 21),
  pictures: at('speak in pictures', 21),
  tuned: at('tuned it with', 21),
  grpo: at('g r p o', 21),
  better: at('follows prompts better', 21),
  words: at('language model needs words', 22),
  translator: at('built a translator', 22),
  between: at('between pixels and tokens', 22),
  params: at('six hundred forty two', 22),
  cuts: at('cuts the image', 23),
  squares: at('little squares', 23),
  sixteen: at('sixteen pixels', 23),
  token: at('one token', 23),
  list: at('one hundred ninety six thousand', 23),
  single: at('a single square', 24),
  numbers: at('seven hundred sixty eight', 24),
  squeezes: at('squeezes', 24),
  choice: at('one choice', 24),
  size: at('ten twenty four', 25),
  rows: at('sixty four rows', 25),
  total: at('four thousand ninety six', 25),
  row: at('row by row', 25),
  dice: at('rolls the dice', 25),
  diff: at('different picture', 25),
  original: at('original dall e', 26),
  fourTimes: at('four times as many', 26),
  limit: at('real limit', 26),
  megapixel: at('one megapixel', 26),
};

// ---------------------------------------------------------------- the release

const release = {
  id: 'nvidia-release',
  title: 'A model you can download',
  start: start(18),
  end: start(20),
  draw(ctx, t) {
    const cX = 410;
    const cY = 214;
    const cW = 1100;
    const cH = 606;
    const ca = p(t, q.joined - 0.1, 0.55);
    card(ctx, cX, cY, cW, cH, {
      fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 24, alpha: ca,
      accent: C.mauve, accentW: 4,
    });

    // NVIDIA tag.
    const na = p(t, q.joined, 0.45);
    pill(ctx, cX + 62, cY + 82, 'NVIDIA', {
      size: 36, color: C.mauve, bg: 'rgba(203,166,247,0.10)', padX: 16, padY: 8, alpha: na,
    });

    // Download tag.
    const dl = p(t, q.download - 0.1, 0.5);
    if (dl > 0) {
      icon(ctx, 'download', cX + cW - 350, cY + 54, 48, { color: C.green, alpha: dl, width: 3.2 });
      text(ctx, 'downloadable', cX + cW - 290, cY + 88, {
        size: 36, weight: 500, color: C.green, alpha: dl,
      });
    }

    // Generic placeholder is replaced by the real name on its cue.
    const genA = p(t, q.joined + 0.15, 0.45) * (1 - p(t, q.called - 0.1, 0.4));
    if (genA > 0) {
      text(ctx, 'a new image model', cX + 62, cY + 204, {
        size: 44, weight: 400, family: F.body, color: C.muted, alpha: genA,
      });
    }

    const nameA = p(t, q.called - 0.1, 0.55);
    if (nameA > 0) {
      const name = 'Nemotron-Labs-Image-30B-A3B';
      const size = 46;
      const x0 = cX + 62;
      const y0 = cY + 208;
      text(ctx, name, x0, y0, {
        size, weight: 500, color: C.fg, alpha: nameA, ls: -0.4,
      });
      const i30 = name.indexOf('30B');
      const iA3B = name.indexOf('A3B');
      const x30 = x0 + measure(ctx, name.slice(0, i30), size, 500);
      const xA3B = x0 + measure(ctx, name.slice(0, iA3B), size, 500);
      const w30 = measure(ctx, '30B', size, 500);
      const wA3B = measure(ctx, 'A3B', size, 500);
      underline(ctx, x30, y0 + 22, w30, {
        color: C.lavender, width: 3, progress: p(t, q.thirtyB - 0.05, 0.5), alpha: 0.9 * nameA,
      });
      underline(ctx, xA3B, y0 + 22, wA3B, {
        color: C.green, width: 3, progress: p(t, q.a3b - 0.05, 0.5), alpha: 0.9 * nameA,
      });
    }

    // Closed number slot. The value stays hidden until its own scene.
    const boxA = p(t, q.oneNumber - 0.1, 0.55);
    if (boxA > 0) {
      const bx = cX + cW - 402;
      const by = cY + 380;
      const bw = 340;
      const bh = 150;
      const pulse = 0.82 + 0.18 * Math.sin(t * 4.2);
      card(ctx, bx, by, bw, bh, {
        fill: 'rgba(249,226,175,0.04)', stroke: 'rgba(249,226,175,0.6)', r: 16,
        dash: [8, 7], alpha: boxA,
      });
      text(ctx, '?', bx + 56, by + 102, {
        size: 76, weight: 500, color: C.yellow, alpha: boxA * (q.wild ? pulse : 1),
      });
      text(ctx, 'one number', bx + 112, by + 88, {
        size: 36, weight: 400, family: F.body, color: C.muted, alpha: boxA,
      });
    }
  },
};

// ---------------------------------------------------------------- 30B / A3B / MoE

const moe = {
  id: 'moe',
  title: 'Thirty billion, three active',
  start: start(20),
  end: start(21),
  hardCut: true,
  draw(ctx, t) {
    // Total parameters.
    const ta = p(t, q.thirty - 0.15, 0.55);
    text(ctx, '30B', 220, 330, {
      size: 104, weight: 500, color: C.lavender, alpha: ta, ls: -4,
    });
    text(ctx, 'total parameters', 222, 386, {
      size: 40, weight: 400, family: F.body, color: C.muted, alpha: ta,
    });

    // Thirty dots, three active.
    const dotsA = p(t, q.thirty + 0.35, 0.45);
    if (dotsA > 0) {
      const active = p(t, q.threeB - 0.05, 0.45);
      for (let i = 0; i < 30; i++) {
        const cx = 228 + (i % 10) * 22;
        const cy = 444 + Math.floor(i / 10) * 22;
        const on = i >= 13 && i < 16 && active > 0;
        ctx.save();
        ctx.globalAlpha = dotsA * (on ? active : 0.34);
        ctx.fillStyle = on ? C.green : C.muted;
        ctx.beginPath();
        ctx.arc(cx, cy, 5.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Active params.
    const aa = p(t, q.threeB - 0.15, 0.55);
    text(ctx, '3B', 220, 586, {
      size: 104, weight: 500, color: C.green, alpha: aa, ls: -4,
    });
    text(ctx, 'active on any one piece', 222, 642, {
      size: 40, weight: 400, family: F.body, color: C.muted, alpha: aa,
    });

    const hfA = p(t, 207.3, 0.5);
    text(ctx, 'Hugging Face lists ~33B', 220, 730, {
      size: 36, weight: 400, family: F.body, color: C.dim, alpha: hfA,
    });

    // Empty MoE field holds the right side from the start.
    const ghostG = 0.5 * (1 - p(t, q.moe - 0.1, 0.45));
    if (ghostG > 0) {
      const cols = 8, rows = 5, cell = 60, gap = 14;
      for (let i = 0; i < cols * rows; i++) {
        const cx = 930 + (i % cols) * (cell + gap) + cell / 2;
        const cy = 260 + Math.floor(i / cols) * (cell + gap) + cell / 2;
        ctx.save();
        ctx.globalAlpha *= ghostG;
        ctx.strokeStyle = 'rgba(205,214,244,0.24)';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.arc(cx, cy, cell / 2, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // MoE field.
    const ga = p(t, q.moe - 0.1, 0.5);
    text(ctx, 'mixture of experts', 930, 210, {
      size: 44, weight: 500, color: C.green, alpha: ga,
    });
    // hospital icon + metaphor label
    if (ga > 0) {
      icon(ctx, 'hospital', 930, 632, 64, { color: C.muted, alpha: ga, width: 3 });
      text(ctx, 'a hospital of specialists', 1008, 678, {
        size: 36, weight: 400, family: F.body, color: C.dim, alpha: ga,
      });
    }
    const gridA = p(t, q.moe - 0.15, 0.55);
    if (gridA > 0) {
      const phase = Math.floor((t - q.hospital) / 1.35);
      const cols = 8;
      const rows = 5;
      const cell = 60;
      const gap = 14;
      const gx = 930;
      const gy = 260;
      for (let i = 0; i < cols * rows; i++) {
        const cx = gx + (i % cols) * (cell + gap) + cell / 2;
        const cy = gy + Math.floor(i / cols) * (cell + gap) + cell / 2;
        const active = t > q.hospital && phase >= 0 && (i + phase * 3) % 40 < 3;
        ctx.save();
        ctx.globalAlpha *= gridA;
        ctx.fillStyle = active ? C.green : C.surface;
        ctx.strokeStyle = active ? C.green : 'rgba(205,214,244,0.20)';
        ctx.lineWidth = active ? 2 : 1.4;
        ctx.beginPath();
        ctx.arc(cx, cy, cell / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        icon(ctx, 'person', cx - 14, cy - 16, 28, {
          color: active ? C.bg : C.muted, alpha: gridA * (active ? 1 : 0.8), width: 4,
        });
      }
    }
  },
};

// ---------------------------------------------------------------- lineage / GRPO

const lineage = {
  id: 'lineage',
  title: 'A text model taught to see',
  start: start(21),
  end: start(22),
  draw(ctx, t) {
    // Ghost top row.
    const gA = p(t, q.scratch - 0.15, 0.5);
    if (gA > 0) {
      card(ctx, 180, 218, 520, 150, {
        fill: null, stroke: 'rgba(205,214,244,0.4)', r: 18, dash: [9, 8], alpha: gA * 0.8,
      });
      card(ctx, 900, 218, 560, 150, {
        fill: null, stroke: 'rgba(205,214,244,0.4)', r: 18, dash: [9, 8], alpha: gA * 0.8,
      });
    }

    const leftA = p(t, q.nano - 0.1, 0.55);
    if (leftA > 0) {
      card(ctx, 180, 218, 520, 150, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 18, alpha: leftA,
        accent: C.lavender, accentW: 3,
      });
      text(ctx, 'Nemotron 3 Nano', 220, 288, {
        size: 46, weight: 500, color: C.fg, alpha: leftA,
      });
      text(ctx, 'text model', 220, 334, {
        size: 36, weight: 400, family: F.body, color: C.muted, alpha: leftA,
      });
    }

    const arrowA = p(t, q.design - 0.1, 0.55);
    if (arrowA > 0) {
      arrow(ctx, 712, 294, 888, 294, {
        color: C.muted, width: 2.4, progress: arrowA, head: 12, alpha: 0.7,
      });
      text(ctx, 'same design', 800, 260, {
        size: 36, weight: 400, family: F.body, color: C.dim, align: 'center', alpha: arrowA,
      });
    }

    const rightA = p(t, q.design - 0.05, 0.55);
    if (rightA > 0) {
      card(ctx, 900, 218, 560, 150, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 18, alpha: rightA,
        accent: C.mauve, accentW: 3,
      });
      text(ctx, 'Image model', 940, 288, {
        size: 46, weight: 500, color: C.fg, alpha: rightA,
      });
      text(ctx, 'same design', 940, 334, {
        size: 36, weight: 400, family: F.body, color: C.muted, alpha: rightA,
      });
      const picA = p(t, q.pictures - 0.1, 0.5);
      if (picA > 0) {
        icon(ctx, 'image', 1330, 248, 64, { color: C.sky, alpha: picA, width: 3 });
      }
    }

    // Empty loop slots hold the lower frame until the tuning beat.
    const ghostLoop = 0.75 * (1 - p(t, q.tuned - 0.2, 0.45));
    if (ghostLoop > 0) {
      const slots = [[180, 260, 120], [520, 260, 120], [860, 260, 120], [1200, 440, 144]];
      for (const [x, w, h] of slots) {
        card(ctx, x, 560, w, h, {
          fill: null, stroke: 'rgba(205,214,244,0.4)', r: 14, dash: [8, 8], alpha: ghostLoop,
        });
      }
    }

    // GRPO loop.
    const loopA = p(t, q.tuned - 0.15, 0.55);
    if (loopA <= 0) return;
    const cards = [
      { x: 180, w: 260, label: 'prompt' },
      { x: 520, w: 260, label: 'model' },
      { x: 860, w: 260, label: 'answer' },
    ];
    cards.forEach((c, i) => {
      const a = loopA * p(t, q.tuned - 0.15 + i * 0.12, 0.4);
      card(ctx, c.x, 560, c.w, 120, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 14, alpha: a,
      });
      text(ctx, c.label, c.x + c.w / 2, 628, {
        size: 40, weight: 400, family: F.body, color: C.muted, align: 'center', alpha: a,
      });
    });
    arrow(ctx, 450, 620, 508, 620, { color: C.muted, width: 2.2, progress: loopA, head: 10, alpha: 0.6 });
    arrow(ctx, 790, 620, 848, 620, { color: C.muted, width: 2.2, progress: loopA, head: 10, alpha: 0.6 });
    arrow(ctx, 1130, 620, 1188, 620, { color: C.muted, width: 2.2, progress: loopA, head: 10, alpha: 0.6 });

    // GRPO card.
    const grpoA = p(t, q.grpo - 0.15, 0.55);
    if (grpoA > 0) {
      card(ctx, 1200, 548, 440, 144, {
        fill: C.surface2, stroke: 'rgba(166,227,161,0.5)', r: 16, alpha: grpoA,
        accent: C.green, accentW: 4,
      });
      text(ctx, 'GRPO', 1244, 614, {
        size: 48, weight: 500, color: C.green, alpha: grpoA,
      });
      text(ctx, 'reinforcement learning', 1244, 662, {
        size: 36, weight: 400, family: F.body, color: C.muted, alpha: grpoA,
      });
      // feedback arc
      const arc = p(t, q.grpo + 0.25, 0.55);
      if (arc > 0) {
        ctx.save();
        ctx.globalAlpha *= grpoA * arc;
        ctx.strokeStyle = 'rgba(166,227,161,0.55)';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([8, 8]);
        ctx.beginPath();
        ctx.moveTo(1420, 540);
        ctx.quadraticCurveTo(1050, 420, 650, 540);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = C.green;
        ctx.beginPath();
        ctx.moveTo(650, 540);
        ctx.lineTo(664, 528);
        ctx.lineTo(666, 546);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    const ba = p(t, q.better - 0.1, 0.5);
    if (ba > 0) {
      icon(ctx, 'check', 1060, 582, 44, { color: C.green, alpha: ba, width: 3.4 });
      text(ctx, 'follows prompts better', 860, 730, {
        size: 36, weight: 400, family: F.body, color: C.green, alpha: ba,
      });
    }
  },
};

// ---------------------------------------------------------------- translator

const translator = {
  id: 'translator',
  title: 'A translator for pixels',
  start: start(22),
  end: start(23),
  draw(ctx, t) {
    const catA = p(t, q.words - 0.1, 0.55);
    drawPicture(ctx, CAT_A, 200, 300, 280, 280, {
      alpha: catA, radius: 16, borderColor: 'rgba(205,214,244,0.18)',
    });
    text(ctx, 'pixels', 340, 640, {
      size: 40, weight: 400, family: F.body, color: C.sky, align: 'center', alpha: catA,
    });

    // Empty token grid holds the right side.
    const ghostT = 0.5 * (1 - p(t, q.words + 0.4, 0.45));
    if (ghostT > 0) {
      for (let i = 0; i < 16; i++) {
        const cx = 1250 + (i % 4) * 78;
        const cy = 330 + Math.floor(i / 4) * 78;
        card(ctx, cx, cy, 70, 70, {
          fill: null, stroke: 'rgba(205,214,244,0.24)', r: 8, dash: [7, 7], alpha: ghostT,
        });
      }
    }

    // Token grid.
    const gridA = p(t, q.words + 0.4, 0.55);
    if (gridA > 0) {
      const gx = 1250;
      const gy = 330;
      const cell = 70;
      const gap = 8;
      for (let i = 0; i < 16; i++) {
        const cx = gx + (i % 4) * (cell + gap);
        const cy = gy + Math.floor(i / 4) * (cell + gap);
        const a = gridA * (0.5 + 0.5 * Math.abs(Math.sin(i * 2.7)));
        rr(ctx, cx, cy, cell, cell, 8);
        ctx.fillStyle = i % 5 === 0 ? C.surface2 : C.surface;
        ctx.globalAlpha = a;
        ctx.fill();
        ctx.strokeStyle = 'rgba(205,214,244,0.16)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      text(ctx, 'tokens', 1400, 700, {
        size: 40, weight: 400, family: F.body, color: C.mauve, align: 'center', alpha: gridA,
      });
    }

    // Empty translator card.
    const ghostTr = 0.5 * (1 - p(t, q.translator - 0.1, 0.45));
    if (ghostTr > 0) {
      card(ctx, 700, 330, 420, 220, {
        fill: null, stroke: 'rgba(203,166,247,0.30)', r: 20, dash: [9, 8], alpha: ghostTr,
      });
    }

    // Translator card.
    const trA = p(t, q.translator - 0.1, 0.55);
    if (trA > 0) {
      card(ctx, 700, 330, 420, 220, {
        fill: C.surface2, stroke: 'rgba(205,214,244,0.22)', r: 20, alpha: trA,
        accent: C.mauve, accentW: 4,
      });
      text(ctx, 'translator', 910, 420, {
        size: 48, weight: 500, color: C.fg, align: 'center', alpha: trA,
      });
      text(ctx, 'pixels to tokens', 910, 466, {
        size: 36, weight: 400, family: F.body, color: C.muted, align: 'center', alpha: trA,
      });
    }

    const ba = p(t, q.between - 0.1, 0.55);
    if (ba > 0) {
      arrow(ctx, 500, 440, 688, 440, {
        color: C.muted, width: 2.4, progress: ba, head: 12, alpha: 0.65,
      });
      arrow(ctx, 1132, 440, 1240, 440, {
        color: C.muted, width: 2.4, progress: ba, head: 12, alpha: 0.65,
      });
    }

    const pa = p(t, q.params - 0.1, 0.55);
    if (pa > 0) {
      text(ctx, '642M', 700, 626, {
        size: 56, weight: 500, color: C.lavender, alpha: pa, ls: -1,
      });
      text(ctx, 'parameters', 900, 626, {
        size: 40, weight: 400, family: F.body, color: C.muted, alpha: pa,
      });
    }
  },
};

// ---------------------------------------------------------------- patches / token list

const patches = {
  id: 'patches',
  title: 'One square, one token',
  start: start(23),
  end: start(24),
  draw(ctx, t) {
    const gridA = p(t, q.squares - 0.1, 0.5);
    const gx = 180;
    const gy = 240;
    const gs = 420;
    tileGrid(ctx, CAT_A, gx, gy, gs, gs, {
      reveal: 1, rows: 64, cols: 64, grid: true, gridAlpha: 0.18 * gridA,
      radius: 18, borderColor: 'rgba(205,214,244,0.2)',
      highlight: gridA > 0.5 ? [32, 41] : null,
    });

    // Leader from the highlighted patch to the inset.
    const patchX = gx + (32 + 0.5) * (gs / 64);
    const patchY = gy + (41 + 0.5) * (gs / 64);
    const insetX = 700;
    const insetY = 240;
    const insetS = 260;
    const la = p(t, q.sixteen - 0.15, 0.5);
    if (la > 0) {
      leader(ctx, patchX, patchY, insetX - 8, insetY + insetS / 2, {
        color: 'rgba(139,220,235,0.55)', width: 1.6, alpha: la, dot: 3, progress: la,
      });
    }

    const insA = p(t, q.sixteen - 0.1, 0.55);
    if (insA > 0) {
      ctx.save();
      ctx.globalAlpha *= insA;
      rr(ctx, insetX, insetY, insetS, insetS, 12);
      ctx.clip();
      ctx.fillStyle = C.well;
      ctx.fillRect(insetX, insetY, insetS, insetS);
      ctx.imageSmoothingEnabled = false;
      // a 16 x 16 pixel detail from the cat
      ctx.drawImage(CAT_A, 248, 320, 16, 16, insetX, insetY, insetS, insetS);
      // pixel grid
      ctx.strokeStyle = 'rgba(205,214,244,0.30)';
      ctx.lineWidth = 1;
      for (let i = 1; i < 16; i++) {
        ctx.beginPath();
        ctx.moveTo(insetX + (i / 16) * insetS, insetY);
        ctx.lineTo(insetX + (i / 16) * insetS, insetY + insetS);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(insetX, insetY + (i / 16) * insetS);
        ctx.lineTo(insetX + insetS, insetY + (i / 16) * insetS);
        ctx.stroke();
      }
      ctx.restore();
      ctx.save();
      ctx.globalAlpha *= insA;
      rr(ctx, insetX, insetY, insetS, insetS, 12);
      ctx.strokeStyle = 'rgba(139,220,235,0.55)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
      text(ctx, '16 × 16 pixels', insetX + insetS / 2, insetY + insetS + 48, {
        size: 40, weight: 500, family: F.body, color: C.sky, align: 'center', alpha: insA,
      });
    }

    // Empty token option field.
    const ghostField = 0.45 * (1 - p(t, q.token - 0.15, 0.45));
    if (ghostField > 0) {
      card(ctx, 1100, 240, 528, 352, {
        fill: null, stroke: 'rgba(203,166,247,0.28)', r: 10, dash: [9, 8], alpha: ghostField,
      });
    }

    // Token option field.
    const ta = p(t, q.token - 0.15, 0.55);
    if (ta > 0) {
      const tx = 1100;
      const ty = 240;
      const cols = 12;
      const rows = 8;
      const cell = 38;
      const gap = 6;
      for (let i = 0; i < cols * rows; i++) {
        const cx = tx + (i % cols) * (cell + gap);
        const cy = ty + Math.floor(i / cols) * (cell + gap);
        const selected = i === 36;
        ctx.save();
        ctx.globalAlpha *= ta * (selected ? 1 : 0.55);
        rr(ctx, cx, cy, cell, cell, 6);
        ctx.fillStyle = selected ? 'rgba(203,166,247,0.20)' : C.surface;
        ctx.fill();
        ctx.strokeStyle = selected ? C.mauve : 'rgba(205,214,244,0.16)';
        ctx.lineWidth = selected ? 2.2 : 1.1;
        ctx.stroke();
        ctx.restore();
      }
      text(ctx, '196,560 options', tx, ty + 8 * (cell + gap) + 46, {
        size: 48, weight: 500, color: C.lavender, alpha: ta,
      });
    }

    const oneA = p(t, q.token - 0.05, 0.5);
    if (oneA > 0) {
      arrow(ctx, 968, 400, 1086, 400, {
        color: C.mauve, width: 2.2, progress: oneA, head: 10, alpha: 0.7,
      });
      text(ctx, 'one token', 1028, 370, {
        size: 36, weight: 400, family: F.body, color: C.muted, align: 'center', alpha: oneA,
      });
    }
  },
};

// ---------------------------------------------------------------- 768 numbers -> one choice

const compress = {
  id: 'compress',
  title: '768 numbers into one choice',
  start: start(24),
  end: start(25),
  draw(ctx, t) {
    const ga = p(t, q.single - 0.1, 0.55);
    if (ga > 0) {
      const gx = 300;
      const gy = 240;
      const cols = 32;
      const rows = 24;
      const cell = 14;
      const gap = 3;
      for (let i = 0; i < cols * rows; i++) {
        const cx = gx + (i % cols) * (cell + gap);
        const cy = gy + Math.floor(i / cols) * (cell + gap);
        const v = Math.abs(Math.sin((i * 12.9898 + 7.13) * 43758.5453) % 1);
        ctx.save();
        ctx.globalAlpha = ga * (0.18 + v * 0.75);
        ctx.fillStyle = i % 11 === 0 ? C.sky : C.mauve;
        rr(ctx, cx, cy, cell, cell, 2);
        ctx.fill();
        ctx.restore();
      }
    }
    const na = p(t, q.numbers - 0.15, 0.5);
    text(ctx, '768 numbers', 300, 712, {
      size: 48, weight: 500, color: C.lavender, alpha: na,
    });
    text(ctx, '16 × 16 pixels × 3 channels', 300, 756, {
      size: 36, weight: 400, family: F.body, color: C.dim, alpha: na,
    });

    const sa = p(t, q.squeezes - 0.1, 0.55);
    if (sa > 0) {
      arrow(ctx, 872, 430, 1090, 430, {
        color: C.mauve, width: 3, progress: sa, head: 14, alpha: 0.8,
      });
      text(ctx, 'squeeze', 980, 396, {
        size: 36, weight: 400, family: F.body, color: C.muted, align: 'center', alpha: sa,
      });
    }

    const ghostChip = 0.5 * (1 - p(t, q.choice - 0.15, 0.45));
    if (ghostChip > 0) {
      card(ctx, 1120, 370, 280, 120, {
        fill: null, stroke: 'rgba(203,166,247,0.38)', r: 14, dash: [9, 8], alpha: ghostChip,
      });
    }
    const ca = p(t, q.choice - 0.1, 0.55);
    if (ca > 0) {
      card(ctx, 1120, 370, 280, 120, {
        fill: 'rgba(203,166,247,0.14)', stroke: C.mauve, r: 14, alpha: ca,
      });
      text(ctx, '1', 1260, 446, {
        size: 64, weight: 500, color: C.mauve, align: 'center', alpha: ca,
      });
      text(ctx, 'one choice', 1260, 554, {
        size: 48, weight: 500, color: C.fg, align: 'center', alpha: ca,
      });
      text(ctx, 'one of 196,560', 1260, 610, {
        size: 40, weight: 400, family: F.body, color: C.muted, align: 'center', alpha: ca,
      });
    }
  },
};

// ---------------------------------------------------------------- 64 x 64 / 4096 / dice

const tokens = {
  id: 'tokens',
  title: '4,096 tokens',
  start: start(25),
  end: start(26),
  draw(ctx, t) {
    const gx = 200;
    const gy = 220;
    const gs = 520;
    const gridA = p(t, q.size - 0.1, 0.5);
    tileGrid(ctx, CAT_A, gx, gy, gs, gs, {
      reveal: p(t, q.row - 0.1, 2.8),
      rows: 64, cols: 64, grid: true, gridAlpha: 0.10 + 0.08 * gridA,
      radius: 20, borderColor: 'rgba(205,214,244,0.2)', cursor: true,
    });

    const la = p(t, q.size - 0.1, 0.5);
    text(ctx, '1024 × 1024', 460, 802, {
      size: 40, weight: 400, family: F.body, color: C.muted, align: 'center', alpha: la,
    });
    text(ctx, '64 × 64 squares', 460, 852, {
      size: 40, weight: 500, family: F.body, color: C.sky, align: 'center', alpha: p(t, q.rows - 0.1, 0.5),
    });

    // Empty counter slot.
    const ghost = 0.65 * (1 - p(t, q.total - 0.15, 0.4));
    if (ghost > 0) {
      card(ctx, 900, 350, 400, 180, {
        fill: null, stroke: 'rgba(203,166,247,0.42)', r: 18, dash: [9, 8], alpha: ghost,
      });
    }
    const ca = p(t, q.total - 0.1, 0.5);
    if (ca > 0) {
      const n = Math.round(4096 * p(t, q.total - 0.05, 0.9));
      count(ctx, n, {
        x: 920, y: 470, size: 116, weight: 500, color: C.mauve, alpha: ca, ls: -5,
      });
      text(ctx, 'tokens', 928, 520, {
        size: 44, weight: 400, family: F.body, color: C.muted, alpha: ca,
      });
    }

    // Dice.
    const da = p(t, q.dice - 0.1, 0.5);
    if (da > 0) {
      const shake = t < q.diff - 0.2 ? Math.sin(t * 14) * 5 : 0;
      ctx.save();
      ctx.globalAlpha *= da;
      ctx.translate(1030 + shake, 650);
      ctx.rotate(t < q.diff - 0.2 ? Math.sin(t * 9) * 0.16 : 0);
      icon(ctx, 'dice', -50, -50, 100, { color: C.yellow, width: 3.2 });
      ctx.restore();
    }

    // Empty variant frames hold the right side.
    const ghostV = 0.65 * (1 - p(t, q.diff - 0.2, 0.45));
    if (ghostV > 0) {
      card(ctx, 1260, 300, 220, 220, {
        fill: null, stroke: 'rgba(205,214,244,0.4)', r: 16, dash: [9, 8], alpha: ghostV,
      });
      card(ctx, 1520, 300, 220, 220, {
        fill: null, stroke: 'rgba(205,214,244,0.4)', r: 16, dash: [9, 8], alpha: ghostV,
      });
    }

    // Two variants.
    const va = p(t, q.diff - 0.1, 0.55);
    if (va > 0) {
      drawPicture(ctx, CAT_A, 1260, 300, 220, 220, {
        alpha: va, radius: 16, borderColor: 'rgba(205,214,244,0.2)',
      });
      drawPicture(ctx, CAT_B, 1520, 300, 220, 220, {
        alpha: va, radius: 16, borderColor: 'rgba(205,214,244,0.2)',
      });
      text(ctx, 'same prompt', 1500, 270, {
        size: 36, weight: 400, family: F.body, color: C.muted, align: 'center', alpha: va,
      });
      text(ctx, 'different picture', 1500, 572, {
        size: 40, weight: 500, color: C.fg, align: 'center', alpha: va,
      });
    }
  },
};

// ---------------------------------------------------------------- 4x tokens / one megapixel

const cost = {
  id: 'token-cost',
  title: 'Four times the tokens',
  start: start(26),
  end: start(27),
  draw(ctx, t) {
    const baseX = 360;
    const segW = 280;
    const gap = 6;
    const y1 = 320;
    const y2 = 480;

    text(ctx, 'DALL·E', baseX - 24, y1 + 38, {
      size: 40, weight: 400, family: F.body, color: C.muted, align: 'right', alpha: p(t, q.original - 0.1, 0.5),
    });
    text(ctx, 'this model', baseX - 24, y2 + 38, {
      size: 40, weight: 400, family: F.body, color: C.muted, align: 'right', alpha: p(t, q.fourTimes - 0.1, 0.5),
    });

    // DALL-E bar: one segment.
    const a1 = p(t, q.original - 0.1, 0.6);
    if (a1 > 0) {
      rr(ctx, baseX, y1, segW, 64, 8);
      ctx.fillStyle = C.current;
      ctx.globalAlpha = a1;
      ctx.fill();
      ctx.globalAlpha = 1;
      text(ctx, '1,024', baseX + segW + 18, y1 + 44, {
        size: 48, weight: 500, color: C.fg, alpha: a1,
      });
    }

    // This model: four segments.
    const a2 = p(t, q.fourTimes - 0.1, 0.9);
    if (a2 > 0) {
      for (let i = 0; i < 4; i++) {
        const qq = p(t, q.fourTimes - 0.1 + i * 0.12, 0.45);
        if (qq <= 0) continue;
        rr(ctx, baseX + i * (segW + gap), y2, segW, 64, 8);
        ctx.fillStyle = i === 0 ? C.current : C.mauve;
        ctx.globalAlpha = qq;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      text(ctx, '4,096', baseX + 4 * (segW + gap) + 12, y2 + 44, {
        size: 48, weight: 500, color: C.mauve, alpha: a2,
      });
    }

    // 4x label.
    const ba = p(t, q.fourTimes + 0.3, 0.5);
    if (ba > 0) {
      text(ctx, '4×', 1560, 440, {
        size: 64, weight: 500, color: C.mauve, align: 'center', alpha: ba,
      });
    }

    const lim = p(t, q.limit - 0.1, 0.5);
    if (lim > 0) {
      pill(ctx, baseX, 606, 'a real limit', {
        size: 36, color: C.yellow, bg: 'rgba(249,226,175,0.10)', padX: 16, padY: 8, alpha: lim,
      });
    }

    const ma = p(t, q.megapixel - 0.15, 0.55);
    if (ma > 0) {
      card(ctx, 1120, 690, 440, 140, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.2)', r: 18, alpha: ma,
        accent: C.yellow, accentW: 4,
      });
      text(ctx, '≈ 1 megapixel', 1340, 772, {
        size: 48, weight: 500, color: C.fg, align: 'center', alpha: ma,
      });
      text(ctx, 'recommended size', 1340, 812, {
        size: 36, weight: 400, family: F.body, color: C.muted, align: 'center', alpha: ma,
      });
    }
  },
};

export default [release, moe, lineage, translator, patches, compress, tokens, cost];
