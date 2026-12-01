import {
  W, H, C, F, text, measure, card, pill, icon, p, pe, enter, away, line, arrow,
  bracket, leader, underline, count, rr, clamp, lerp, easeInOut, easeOutCubic,
  drawPicture, sourceTag, CAT_A, CAT_B,
} from '../kit.js';
import { at, start, end } from '../data/timeline.js';

const q = {
  catch3: at('catch three', 40),
  active: at('only three billion', 40),
  memory: at('sit in memory', 40),
  download: at('one hundred twenty gigabytes', 40),
  h100: at('eighty gigabyte', 40),
  example: at('though nvidia calls', 40),
  community: at('the community has', 40),
  fourbit: at('four bits', 40),
  seconds: at('twenty five seconds', 40),
  rtx: at('r t x forty ninety', 40),
  uncompressed: at('uncompressed', 40),
  fourmin: at('four minutes', 40),
  nvidiaSpeed: at('per image speed', 40),
  watch: at('speed is the thing', 40),
};

// ---------------------------------------------------------------- memory / download / H100

const memory = {
  id: 'hardware-memory',
  title: 'Thirty billion in memory',
  start: 450.24,
  end: 468.32,
  draw(ctx, t) {
    const ca = p(t, q.catch3 - 0.1, 0.5);
    pill(ctx, 200, 174, 'Catch 3', {
      size: 36, color: C.peach, bg: 'rgba(250,179,135,0.10)', padX: 14, padY: 6, alpha: ca,
    });
    text(ctx, 'hardware', 400, 190, {
      size: 48, weight: 500, color: C.fg, alpha: ca,
    });

    // Empty memory well holds the left side from the start.
    const ghostMem = 0.7 * (1 - p(t, q.memory - 0.15, 0.45));
    if (ghostMem > 0) {
      card(ctx, 200, 280, 620, 400, {
        fill: null, stroke: 'rgba(180,190,254,0.42)', r: 22, dash: [9, 8], alpha: ghostMem,
      });
    }
    // Empty download card holds the right side.
    const ghostDl = 0.7 * (1 - p(t, q.download - 0.15, 0.45));
    if (ghostDl > 0) {
      card(ctx, 1000, 240, 700, 160, {
        fill: null, stroke: 'rgba(250,179,135,0.42)', r: 18, dash: [9, 8], alpha: ghostDl,
      });
    }
    // Empty H100 slots.
    const ghostH = 0.45 * (1 - p(t, q.h100 - 0.15, 0.4));
    if (ghostH > 0) {
      for (let i = 0; i < 4; i++) {
        card(ctx, 1000 + i * 172, 474, 160, 110, {
          fill: null, stroke: 'rgba(205,214,244,0.26)', r: 12, dash: [8, 7], alpha: ghostH,
        });
      }
    }

    // 30B memory well.
    const memA = p(t, q.memory - 0.1, 0.55);
    if (memA > 0) {
      card(ctx, 200, 280, 620, 400, {
        fill: 'rgba(180,190,254,0.08)', stroke: 'rgba(180,190,254,0.55)', r: 22, alpha: memA,
      });
      text(ctx, '30B in memory', 224, 254, {
        size: 40, weight: 500, color: C.lavender, alpha: memA,
      });
    }
    const actA = p(t, q.active - 0.1, 0.55);
    if (actA > 0) {
      card(ctx, 300, 420, 220, 140, {
        fill: 'rgba(166,227,161,0.14)', stroke: 'rgba(166,227,161,0.7)', r: 14, alpha: actA,
      });
      text(ctx, '3B active', 320, 486, {
        size: 40, weight: 500, color: C.green, alpha: actA,
      });
      text(ctx, 'on this piece', 320, 526, {
        size: 36, weight: 400, family: F.body, color: C.muted, alpha: actA,
      });
    }

    // Download.
    const dlA = p(t, q.download - 0.1, 0.55);
    if (dlA > 0) {
      card(ctx, 1000, 240, 700, 160, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 18, alpha: dlA,
        accent: C.peach, accentW: 4,
      });
      text(ctx, '120+ GB', 1044, 336, {
        size: 76, weight: 500, color: C.peach, alpha: dlA, ls: -2,
      });
      text(ctx, 'full download', 1046, 380, {
        size: 36, weight: 400, family: F.body, color: C.muted, alpha: dlA,
      });
      icon(ctx, 'download', 1600, 280, 64, { color: C.peach, alpha: dlA, width: 3 });
    }

    // 4x H100.
    const ha = p(t, q.h100 - 0.1, 0.55);
    if (ha > 0) {
      text(ctx, '4 × H100', 1000, 446, {
        size: 40, weight: 500, color: C.muted, alpha: ha,
      });
      for (let i = 0; i < 4; i++) {
        const x = 1000 + i * 172;
        const a = ha * p(t, q.h100 - 0.1 + i * 0.1, 0.4);
        card(ctx, x, 474, 160, 110, {
          fill: C.surface, stroke: 'rgba(205,214,244,0.2)', r: 12, alpha: a,
        });
        text(ctx, '80 GB', x + 80, 538, {
          size: 36, weight: 500, color: C.fg, align: 'center', alpha: a,
        });
      }
      const ea = p(t, q.example - 0.1, 0.5);
      if (ea > 0) {
        pill(ctx, 1000, 646, 'an example, not a minimum', {
          size: 36, color: C.yellow, bg: 'rgba(249,226,175,0.10)', padX: 16, padY: 8, alpha: ea,
        });
      }
    }
  },
};

// ---------------------------------------------------------------- community port / no speed

const port = {
  id: 'hardware-port',
  title: 'The community port',
  start: 468.32,
  end: 485.72,
  draw(ctx, t) {
    const ca = p(t, q.community - 0.15, 0.5);
    pill(ctx, 200, 174, 'community port', {
      size: 36, color: C.peach, bg: 'rgba(250,179,135,0.10)', padX: 14, padY: 6, alpha: ca,
    });

    // Empty cards hold the frame before each beat.
    const ghost4 = 0.5 * (1 - p(t, q.fourbit - 0.15, 0.45));
    if (ghost4 > 0) {
      card(ctx, 200, 240, 660, 340, {
        fill: null, stroke: 'rgba(250,179,135,0.3)', r: 20, dash: [9, 8], alpha: ghost4,
      });
      card(ctx, 920, 240, 660, 340, {
        fill: null, stroke: 'rgba(205,214,244,0.26)', r: 20, dash: [9, 8], alpha: ghost4,
      });
      card(ctx, 200, 620, 1380, 180, {
        fill: null, stroke: 'rgba(205,214,244,0.26)', r: 18, dash: [9, 8], alpha: ghost4,
      });
    }

    const fa = p(t, q.fourbit - 0.1, 0.55);
    if (fa > 0) {
      card(ctx, 200, 240, 660, 340, {
        fill: C.surface, stroke: 'rgba(250,179,135,0.4)', r: 20, alpha: fa,
        accent: C.peach, accentW: 4,
      });
      text(ctx, '4-bit', 240, 350, {
        size: 56, weight: 500, color: C.peach, alpha: fa,
      });
      text(ctx, '~25 s / image', 240, 456, {
        size: 72, weight: 500, color: C.fg, alpha: fa, ls: -2,
      });
      text(ctx, 'on an RTX 4090', 240, 516, {
        size: 40, weight: 400, family: F.body, color: C.muted, alpha: fa,
      });
      text(ctx, 'community-posted, unverified', 240, 560, {
        size: 36, weight: 400, family: F.body, color: C.dim, alpha: fa,
      });
    }

    const ua = p(t, q.uncompressed - 0.1, 0.55);
    if (ua > 0) {
      card(ctx, 920, 240, 660, 340, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 20, alpha: ua,
      });
      text(ctx, 'uncompressed', 960, 330, {
        size: 44, weight: 400, family: F.body, color: C.muted, alpha: ua,
      });
      text(ctx, '~4 min / image', 960, 440, {
        size: 72, weight: 500, color: C.fg, alpha: ua, ls: -2,
      });
      text(ctx, 'same RTX 4090', 960, 500, {
        size: 40, weight: 400, family: F.body, color: C.dim, alpha: ua,
      });
    }

    const na = p(t, q.nvidiaSpeed - 0.1, 0.55);
    if (na > 0) {
      card(ctx, 200, 620, 1380, 180, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 18, alpha: na,
      });
      text(ctx, 'NVIDIA: per-image speed', 240, 684, {
        size: 40, weight: 500, color: C.muted, alpha: na,
      });
      card(ctx, 780, 636, 500, 80, {
        fill: 'rgba(243,139,168,0.06)', stroke: 'rgba(243,139,168,0.55)', r: 12,
        dash: [8, 7], alpha: na,
      });
      text(ctx, 'not listed', 1030, 690, {
        size: 48, weight: 500, color: C.red, align: 'center', alpha: na,
      });
      const wa = p(t, q.watch - 0.1, 0.5);
      if (wa > 0) {
        icon(ctx, 'eye', 240, 726, 40, { color: C.yellow, alpha: wa, width: 3 });
        text(ctx, 'speed is the thing to watch', 300, 748, {
          size: 36, weight: 400, family: F.body, color: C.yellow, alpha: wa,
        });
      }
    }
  },
};

export default [memory, port];
