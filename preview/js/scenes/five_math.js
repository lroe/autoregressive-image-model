import {
  W, H, C, F, text, measure, card, pill, icon, p, pe, enter, away, line, arrow,
  bracket, leader, underline, count, rr, clamp, lerp, easeInOut, easeOutCubic,
  drawPicture, sourceTag, hbar, CAT_A, CAT_STEPS, drawSphereCluster, drawLattice,
} from '../kit.js';
import { at, start, end } from '../data/timeline.js';

const q = {
  wild: at('wild part', 27),
  exact: at('that exact number', 27),
  random: at('isn\'t random', 27),
  famous: at('famous number', 27),
  spheres: at('imagine equal', 27),
  dimensions: at('twenty four dimensions', 27),
  touch: at('touch a single sphere', 27),
  exactly: at('exactly that number', 27),
  proved: at('nineteen seventy nine', 27),
  leech: at('leech lattice', 27),
  vocab: at('visual vocabulary', 27),
  honestly: at('honestly', 28),
  measured: at('what nvidia measured', 28),
  tested: at('one hundred seventy eight thousand', 29),
  rebuilt: at('rebuilt pictures', 29),
  emu: at('emu three point five', 29),
  nvidiaScore: at('twenty nine point five seven', 29),
  emuScore: at('twenty six point zero eight', 29),
  psnr: at('p s n r', 29),
  fast7: at('seven times faster', 29),
  fast11: at('eleven times faster', 29),
  a100: at('a one hundred', 29),
  own: at('nvidia\'s own numbers', 29),
};

// ---------------------------------------------------------------- 196,560 / Leech lattice

const leech = {
  id: 'leech',
  title: '196,560',
  start: start(27),
  end: 301.76,
  draw(ctx, t) {
    const introDim = p(t, 297.28, 0.55);
    const mathA = 1 - 0.65 * introDim;

    // The question, then the number.
    const qa = p(t, 275.3, 0.5);
    const numA = p(t, q.exact - 0.05, 0.55);
    if (qa > 0 && numA < 1) {
      text(ctx, '?', 960, 276, {
        size: 160, weight: 500, color: C.lavender, align: 'center',
        alpha: qa * (1 - numA),
      });
    }
    if (numA > 0) {
      text(ctx, '196,560', 960, 276, {
        size: 138, weight: 500, color: C.lavender, align: 'center',
        alpha: numA * mathA, ls: -6,
      });
      text(ctx, 'options in the list', 960, 336, {
        size: 40, weight: 400, family: F.body, color: C.muted, align: 'center',
        alpha: numA * mathA,
      });
    }

    // 2D packing.
    const twoA = p(t, q.spheres - 0.1, 0.55);
    if (twoA > 0) {
      drawSphereCluster(ctx, 430, 600, 40, 6, {
        alpha: twoA * mathA, color: C.mauve, centerColor: C.yellow,
      });
      text(ctx, '2D · 6 touch', 430, 770, {
        size: 40, weight: 400, family: F.body, color: C.muted, align: 'center',
        alpha: twoA * mathA,
      });
    }

    // 24D lattice.
    const dA = p(t, q.dimensions - 0.1, 0.55);
    if (dA > 0) {
      drawLattice(ctx, 1080, 500, 420, 250, {
        alpha: dA * mathA * 0.9, color: C.lavender, cols: 12, rows: 8,
        highlight: [6, 4],
      });
      // central sphere
      ctx.save();
      ctx.globalAlpha *= dA * mathA;
      ctx.fillStyle = 'rgba(180,190,254,0.20)';
      ctx.beginPath();
      ctx.arc(1309, 643, 32, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = C.yellow;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.restore();
      text(ctx, '24D', 1290, 790, {
        size: 44, weight: 500, color: C.lavender, align: 'center', alpha: dA * mathA,
      });
    }

    // Number link.
    const la = p(t, q.exactly - 0.1, 0.5);
    if (la > 0) {
      leader(ctx, 1309, 500, 1080, 330, {
        color: 'rgba(180,190,254,0.45)', width: 1.6, alpha: la * mathA, dot: 3, progress: la,
      });
    }

    const pa = p(t, q.proved - 0.1, 0.5);
    if (pa > 0) {
      pill(ctx, 960, 382, 'proved in 1979', {
        size: 36, color: C.lavender, bg: 'rgba(180,190,254,0.10)',
        padX: 16, padY: 7, align: 'center', alpha: pa * mathA,
      });
    }

    const na = p(t, q.leech - 0.1, 0.55);
    if (na > 0) {
      text(ctx, 'Leech lattice', 1290, 850, {
        size: 56, weight: 500, color: C.fg, align: 'center', alpha: na * mathA,
      });
    }

    // Visual vocabulary: a small token grid attached to the lattice.
    const va = p(t, q.vocab - 0.1, 0.5);
    if (va > 0) {
      arrow(ctx, 1504, 650, 1512, 650, {
        color: C.muted, width: 2, progress: va, head: 8, alpha: va * mathA,
      });
      for (let i = 0; i < 12; i++) {
        rr(ctx, 1516 + (i % 4) * 38, 612 + Math.floor(i / 4) * 38, 32, 32, 5);
        ctx.fillStyle = i === 5 ? 'rgba(203,166,247,0.3)' : 'rgba(205,214,244,0.10)';
        ctx.globalAlpha = va * mathA;
        ctx.fill();
        ctx.strokeStyle = i === 5 ? C.mauve : 'rgba(205,214,244,0.25)';
        ctx.lineWidth = i === 5 ? 2 : 1;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      text(ctx, 'visual vocabulary', 1516, 756, {
        size: 36, weight: 400, family: F.body, color: C.muted, alpha: va * mathA,
      });
    }

    // Honest uncertainty.
    if (introDim > 0) {
      card(ctx, 500, 772, 920, 152, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.2)', r: 18, alpha: introDim,
        accent: C.yellow, accentW: 4,
      });
      text(ctx, 'How much does it help?', 960, 838, {
        size: 44, weight: 400, family: F.body, color: C.fg, align: 'center', alpha: introDim,
      });
      text(ctx, 'Unknown.', 960, 900, {
        size: 48, weight: 500, color: C.yellow, align: 'center', alpha: introDim,
      });
    }
  },
};

// ---------------------------------------------------------------- translator results

const results = {
  id: 'translator-results',
  title: 'The translator results',
  start: 301.76,
  end: start(30),
  draw(ctx, t) {
    // Empty stat slot and bars hold the frame before the results.
    const ghostBase = 0.55 * (1 - p(t, q.tested - 0.15, 0.45));
    if (ghostBase > 0) {
      card(ctx, 220, 210, 430, 150, {
        fill: null, stroke: 'rgba(180,190,254,0.28)', r: 14, dash: [9, 8], alpha: ghostBase,
      });
      for (const yy of [470, 590]) {
        card(ctx, 420, yy, 580, 64, {
          fill: null, stroke: 'rgba(205,214,244,0.22)', r: 8, dash: [8, 7], alpha: ghostBase * 0.8,
        });
      }
    }
    // Empty speed cards hold the right side.
    const ghostSpeed = 0.5 * (1 - p(t, q.fast7 - 0.15, 0.4));
    if (ghostSpeed > 0) {
      card(ctx, 1180, 300, 500, 150, {
        fill: null, stroke: 'rgba(166,227,161,0.28)', r: 16, dash: [9, 8], alpha: ghostSpeed,
      });
      card(ctx, 1180, 490, 500, 150, {
        fill: null, stroke: 'rgba(166,227,161,0.28)', r: 16, dash: [9, 8], alpha: ghostSpeed,
      });
    }
    const sa = p(t, q.tested - 0.15, 0.55);
    text(ctx, '≈ 178,000', 220, 286, {
      size: 96, weight: 500, color: C.lavender, alpha: sa, ls: -4,
    });
    text(ctx, 'test images', 222, 340, {
      size: 44, weight: 400, family: F.body, color: C.muted, alpha: sa,
    });

    // Bars.
    const barX = 420;
    const maxW = 580;
    const y1 = 470;
    const y2 = 590;
    const b1 = p(t, q.rebuilt - 0.1, 0.8);
    const b2 = p(t, q.emu - 0.1, 0.8);
    if (b1 > 0) {
      text(ctx, 'NVIDIA', barX - 24, y1 + 40, {
        size: 40, weight: 400, family: F.body, color: C.fg, align: 'right', alpha: b1,
      });
      hbar(ctx, barX, y1, maxW, 64, 29.57 / 30, {
        color: C.mauve, alpha: b1, r: 8,
      });
      text(ctx, '29.57', barX + (29.57 / 30) * maxW + 18, y1 + 44, {
        size: 48, weight: 500, color: C.mauve, alpha: b1,
      });
    }
    if (b2 > 0) {
      text(ctx, 'Emu 3.5', barX - 24, y2 + 40, {
        size: 40, weight: 400, family: F.body, color: C.muted, align: 'right', alpha: b2,
      });
      hbar(ctx, barX, y2, maxW, 64, 26.08 / 30, {
        color: C.current, alpha: b2, r: 8,
      });
      text(ctx, '26.08', barX + (26.08 / 30) * maxW + 18, y2 + 44, {
        size: 48, weight: 500, color: C.fg, alpha: b2,
      });
    }
    const la = p(t, q.psnr - 0.1, 0.5);
    if (la > 0) {
      text(ctx, 'PSNR · higher is better', 220, 738, {
        size: 36, weight: 400, family: F.body, color: C.dim, alpha: la,
      });
    }

    // Fast callouts.
    const f7 = p(t, q.fast7 - 0.1, 0.5);
    if (f7 > 0) {
      card(ctx, 1180, 300, 500, 150, {
        fill: C.surface, stroke: 'rgba(166,227,161,0.35)', r: 16, alpha: f7,
        accent: C.green, accentW: 3,
      });
      text(ctx, '7×', 1220, 396, {
        size: 72, weight: 500, color: C.green, alpha: f7,
      });
      text(ctx, 'faster encoding', 1350, 388, {
        size: 40, weight: 400, family: F.body, color: C.fg, alpha: f7,
      });
    }
    const f11 = p(t, q.fast11 - 0.1, 0.5);
    if (f11 > 0) {
      card(ctx, 1180, 490, 500, 150, {
        fill: C.surface, stroke: 'rgba(166,227,161,0.35)', r: 16, alpha: f11,
        accent: C.green, accentW: 3,
      });
      text(ctx, '11×', 1220, 586, {
        size: 72, weight: 500, color: C.green, alpha: f11,
      });
      text(ctx, 'faster decoding', 1350, 578, {
        size: 40, weight: 400, family: F.body, color: C.fg, alpha: f11,
      });
    }
    const aa = p(t, q.a100 - 0.1, 0.5);
    if (aa > 0) {
      text(ctx, 'on an A100 GPU', 1180, 700, {
        size: 36, weight: 400, family: F.body, color: C.muted, alpha: aa,
      });
    }
    const oa = p(t, 320.4, 0.5);
    if (oa > 0) {
      pill(ctx, 1180, 760, 'NVIDIA’s own numbers', {
        size: 36, color: C.peach, bg: 'rgba(250,179,135,0.10)',
        padX: 16, padY: 8, alpha: oa,
      });
    }
  },
};

export default [leech, results];
