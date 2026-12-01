import {
  W, H, C, F, text, measure, card, pill, icon, p, pe, enter, away, line, arrow,
  bracket, leader, underline, count, rr, clamp, lerp, easeInOut, easeOutCubic,
  drawPicture, tileGrid, sourceTag, numberedChip, CAT_A, CAT_B, CAT_C,
  CAT_STEPS, NOISE,
} from '../kit.js';
import { at, start, end } from '../data/timeline.js';

const q = {
  opposite: at('does the opposite', 11),
  older: at('older than', 11),
  jan: at('january', 12),
  dall: at('first dall e', 12),
  twelve: at('twelve billion', 12),
  gpt3: at('version of gpt three', 12),
  trick: at("here's the trick", 13),
  sentence: at('treated a picture like a sentence', 13),
  chopped: at('chopped the image', 13),
  thousand: at('one thousand twenty four', 13),
  tokens: at('called tokens', 13),
  guessed: at('guessed them one at a time', 13),
  autoregressive: at('autoregressive', 13),
  depends: at('every new piece', 13),
  firstTry: at("didn't show the first try", 14),
  fiveTwelve: at('five hundred twelve', 14),
  clip: at('clip', 14),
  topThirtyTwo: at('top thirty two', 14),
  makeLot: at('make a lot', 14),
  pickBest: at('pick the best', 14),
  spotlight: at('took over the spotlight', 15),
  famous: at('famous names', 15),
  neverDied: at('never really died', 16),
  var: at('var', 16),
  bestPaper: at('best paper', 16),
  blurry: at('blurry first', 16),
  beat: at('beating a diffusion model', 16),
  march: at('march of twenty twenty five', 17),
  gpt4o: at('gpt four oh', 17),
  auto: at('autoregressive', 17),
  suspected: at('suspected a diffusion step', 17),
  hold: at('hold onto that', 17),
};

// Pre-rendered contact sheets keep the 512-candidate beat crisp and cheap.
function makeCandidateSheet() {
  const cols = 32;
  const rows = 16;
  const cell = 36;
  const gap = 4;
  const S = 2;
  const c = document.createElement('canvas');
  c.width = cols * (cell + gap) * S;
  c.height = rows * (cell + gap) * S;
  const g = c.getContext('2d');
  const variants = [CAT_A, CAT_B, CAT_C];
  for (let i = 0; i < cols * rows; i++) {
    const cx = (i % cols) * (cell + gap) * S;
    const cy = Math.floor(i / cols) * (cell + gap) * S;
    const img = variants[(i * 17 + Math.floor(i / 7)) % 3];
    g.save();
    g.beginPath();
    g.roundRect(cx, cy, cell * S, cell * S, 4 * S);
    g.clip();
    g.drawImage(img, 0, 0, img.width, img.height, cx, cy, cell * S, cell * S);
    g.restore();
    g.strokeStyle = 'rgba(205,214,244,0.14)';
    g.lineWidth = 1.4 * S;
    g.strokeRect(cx + 0.5, cy + 0.5, cell * S - 1, cell * S - 1);
  }
  return c;
}

function makeTopSheet() {
  const cols = 8;
  const rows = 4;
  const cell = 72;
  const gap = 8;
  const c = document.createElement('canvas');
  c.width = cols * (cell + gap);
  c.height = rows * (cell + gap);
  const g = c.getContext('2d');
  const variants = [CAT_A, CAT_B, CAT_C];
  for (let i = 0; i < cols * rows; i++) {
    const cx = (i % cols) * (cell + gap);
    const cy = Math.floor(i / cols) * (cell + gap);
    const img = variants[(i * 5 + 1) % 3];
    g.save();
    g.beginPath();
    g.roundRect(cx, cy, cell, cell, 6);
    g.clip();
    g.drawImage(img, 0, 0, img.width, img.height, cx, cy, cell, cell);
    g.restore();
    g.strokeStyle = 'rgba(205,214,244,0.2)';
    g.lineWidth = 1.4;
    g.strokeRect(cx + 0.5, cy + 0.5, cell - 1, cell - 1);
  }
  return c;
}

const CANDIDATES = makeCandidateSheet();
const TOP32 = makeTopSheet();

// ---------------------------------------------------------------- older idea / DALL-E

const older = {
  id: 'older-idea',
  title: 'An older idea',
  start: start(11),
  end: start(13),
  hardCut: true,
  draw(ctx, t) {
    const gx = 180;
    const gy = 220;
    const gs = 520;
    const reveal = p(t, 96.2, 2.4);
    tileGrid(ctx, CAT_A, gx, gy, gs, gs, {
      reveal: reveal, rows: 64, cols: 64, grid: true, gridAlpha: 0.08,
      radius: 20, borderColor: 'rgba(205,214,244,0.2)', cursor: true,
    });
    text(ctx, 'one at a time', gx + gs / 2, gy + gs + 56, {
      size: 44, weight: 500, color: C.mauve, align: 'center',
      alpha: p(t, 97.2, 0.5),
    });

    // A ghost card on the right holds the frame before its cue.
    const ghost = 0.5 * (1 - p(t, q.jan - 0.2, 0.4));
    if (ghost > 0) {
      card(ctx, 1100, 286, 600, 540, {
        fill: null, stroke: 'rgba(205,214,244,0.30)', r: 22, dash: [9, 9], alpha: ghost,
      });
    }

    // The older-idea arrow.
    const oa = p(t, q.older - 0.1, 0.55);
    if (oa > 0) {
      arrow(ctx, gx + gs + 22, 480, 1080, 480, {
        color: C.muted, width: 2.2, progress: oa, head: 12, alpha: 0.7,
      });
      text(ctx, 'older', gx + gs + 70, 452, {
        size: 36, weight: 400, family: F.body, color: C.dim, alpha: oa,
      });
    }

    // DALL-E card.
    const da = p(t, q.jan - 0.15, 0.6);
    if (da > 0) {
      card(ctx, 1100, 286, 600, 540, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 22, alpha: da,
        accent: C.lavender, accentW: 4,
      });
      text(ctx, 'Jan 2021', 1150, 374, {
        size: 40, weight: 400, family: F.body, color: C.muted, alpha: da,
      });
      text(ctx, 'DALL·E', 1150, 478, {
        size: 76, weight: 500, color: C.fg, alpha: da, ls: -1,
      });
      const fa = p(t, q.dall - 0.05, 0.5);
      if (fa > 0) {
        pill(ctx, 1150, 528, 'first', {
          size: 36, color: C.lavender, bg: 'rgba(180,190,254,0.10)', padX: 14, padY: 6, alpha: da * fa,
        });
      }
      const ghostRows = 1 - p(t, q.twelve - 0.15, 0.35);
      if (ghostRows > 0) {
        card(ctx, 1150, 590, 400, 64, {
          fill: null, stroke: 'rgba(180,190,254,0.55)', r: 10, dash: [7, 7], alpha: da * 0.9 * ghostRows,
        });
        line(ctx, 1150, 704, 1540, 704, {
          color: 'rgba(205,214,244,0.35)', width: 2, alpha: da * 0.8 * ghostRows, rough: 0,
        });
      }
      const ta = p(t, q.twelve - 0.1, 0.55);
      if (ta > 0) {
        text(ctx, '12B parameters', 1150, 636, {
          size: 56, weight: 500, color: C.lavender, alpha: da * ta,
        });
      }
      const ga = p(t, 109.15, 0.5);
      if (ga > 0) {
        text(ctx, 'a GPT-3 for pictures', 1150, 706, {
          size: 36, weight: 400, family: F.body, color: C.muted, alpha: da * ga,
        });
      }
    }
  },
};

// ---------------------------------------------------------------- picture as a sentence

const sentence = {
  id: 'picture-sentence',
  title: 'A picture as a sentence',
  start: start(13),
  end: start(14),
  draw(ctx, t) {
    const gx = 180;
    const gy = 238;
    const gs = 480;

    // The cat is whole at first, then the grid appears.
    tileGrid(ctx, CAT_A, gx, gy, gs, gs, {
      reveal: 1, rows: 32, cols: 32,
      grid: true,
      gridAlpha: 0.26 * p(t, q.chopped - 0.1, 0.45),
      radius: 18, borderColor: 'rgba(205,214,244,0.2)',
    });

    // Tokens light up in reading order.
    const lit = q.guessed - 0.1 > 0
      ? Math.floor(clamp((t - (q.guessed - 0.1)) / 5.4) * 1024)
      : 0;
    if (lit > 0) {
      const cw = gs / 32;
      const ch = gs / 32;
      const fullRows = Math.floor(Math.min(lit, 1024) / 32);
      const part = Math.min(lit, 1024) - fullRows * 32;
      ctx.save();
      ctx.fillStyle = 'rgba(203,166,247,0.22)';
      ctx.fillRect(gx, gy, gs, fullRows * ch);
      if (part > 0) ctx.fillRect(gx, gy + fullRows * ch, part * cw, ch);
      if (lit < 1024) {
        ctx.strokeStyle = C.mauve;
        ctx.lineWidth = 2.2;
        ctx.strokeRect(gx + part * cw, gy + fullRows * ch, cw, ch);
      }
      ctx.restore();
    }

    const tokA = p(t, q.tokens - 0.1, 0.5);
    text(ctx, '1,024 tokens', gx + gs / 2, gy + gs + 58, {
      size: 44, weight: 500, color: C.mauve, align: 'center', alpha: tokA,
    });

    // Chat bubble.
    const bA = p(t, q.trick - 0.05, 0.55);
    if (bA > 0) {
      const bx = 820;
      const by = 236;
      const bw = 900;
      const bh = 338;
      card(ctx, bx, by, bw, bh, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 22, alpha: bA,
      });
      // tail
      ctx.save();
      ctx.globalAlpha *= bA;
      ctx.fillStyle = C.surface;
      ctx.beginPath();
      ctx.moveTo(bx + 52, by + bh - 2);
      ctx.lineTo(bx + 34, by + bh + 34);
      ctx.lineTo(bx + 96, by + bh - 2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // The sentence is typed in step with the guess cue.
      const words = ['a', 'cat', 'on', 'a', 'skateboard'];
      const wordTimes = [118.9, 119.7, 120.5, 121.3, 122.3];
      let typed = '';
      for (let i = 0; i < words.length; i++) {
        if (t >= wordTimes[i]) typed += (i ? ' ' : '') + words[i];
      }
      if (t < 118.9) typed = '';
      text(ctx, typed, bx + 60, by + 148, {
        size: 54, weight: 500, color: C.fg, alpha: bA,
      });
      // cursor
      if (t > 118.6 && t < 122.9) {
        const blink = Math.floor(t * 4) % 2 === 0 ? 1 : 0.2;
        const w = typed ? measure(ctx, typed, 54, 500) : 0;
        ctx.save();
        ctx.globalAlpha *= bA * blink;
        ctx.fillStyle = C.mauve;
        ctx.fillRect(bx + 62 + w, by + 106, 3, 52);
        ctx.restore();
      }
      text(ctx, 'a chatbot guesses the next word', bx + 60, by + 232, {
        size: 36, weight: 400, family: F.body, color: C.muted, alpha: bA * p(t, 120.4, 0.5),
      });
      text(ctx, 'autoregressive', bx + 60, by + 300, {
        size: 44, weight: 500, color: C.mauve, alpha: bA * p(t, q.autoregressive - 0.05, 0.5),
      });
    }

    // Link the picture to the sentence.
    const la = p(t, q.sentence - 0.05, 0.55);
    if (la > 0) {
      arrow(ctx, gx + gs + 30, 430, 806, 430, {
        color: C.muted, width: 2.2, progress: la, head: 12, alpha: 0.6,
      });
    }

    const dep = p(t, q.depends - 0.1, 0.5);
    if (dep > 0) {
      text(ctx, 'each new piece depends on the ones before', 820, 720, {
        size: 36, weight: 400, family: F.body, color: C.dim, alpha: dep,
      });
    }
  },
};

// ---------------------------------------------------------------- 512 -> 32

const candidates = {
  id: 'candidates',
  title: 'Make a lot, pick the best',
  start: start(14),
  end: start(15),
  draw(ctx, t) {
    const gx = 160;
    const gy = 250;
    const gw = 640;
    const gh = 320;

    // Empty candidate slots hold the frame before the sheet arrives.
    const ghostA = 0.55 * (1 - p(t, q.fiveTwelve - 0.15, 0.45));
    if (ghostA > 0) {
      card(ctx, gx, gy, gw, gh, {
        fill: null, stroke: 'rgba(205,214,244,0.28)', r: 16, dash: [9, 9], alpha: ghostA,
      });
      ctx.save();
      ctx.globalAlpha *= ghostA * 0.35;
      ctx.strokeStyle = C.muted;
      ctx.lineWidth = 1;
      for (let i = 1; i < 16; i++) {
        ctx.beginPath();
        ctx.moveTo(gx + (i / 16) * gw, gy);
        ctx.lineTo(gx + (i / 16) * gw, gy + gh);
        ctx.stroke();
      }
      for (let j = 1; j < 8; j++) {
        ctx.beginPath();
        ctx.moveTo(gx, gy + (j / 8) * gh);
        ctx.lineTo(gx + gw, gy + (j / 8) * gh);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Ghost cards hold the reading path.
    const ghostC = 1 - p(t, q.clip - 0.1, 0.4);
    if (ghostC > 0) {
      card(ctx, 862, 330, 190, 150, {
        fill: null, stroke: 'rgba(245,194,231,0.32)', r: 16, dash: [8, 8], alpha: 0.45 * ghostC,
      });
      card(ctx, 1140, 330, 320, 160, {
        fill: null, stroke: 'rgba(205,214,244,0.26)', r: 8, dash: [8, 8], alpha: 0.45 * ghostC,
      });
    }

    // Candidate sheet.
    const sa = p(t, q.fiveTwelve - 0.15, 0.7);
    if (sa > 0) {
      ctx.save();
      ctx.globalAlpha *= sa;
      ctx.drawImage(CANDIDATES, 0, 0, CANDIDATES.width, CANDIDATES.height, gx, gy, gw, gh);
      ctx.restore();
      text(ctx, '512 candidates', gx, gy + gh + 60, {
        size: 44, weight: 500, color: C.sky, alpha: sa,
      });
    }

    // First try gets a red mark.
    const xa = p(t, q.firstTry - 0.1, 0.4) * (1 - p(t, q.fiveTwelve + 0.1, 0.4));
    if (xa > 0) {
      ctx.save();
      ctx.globalAlpha *= xa;
      ctx.strokeStyle = C.red;
      ctx.lineWidth = 4;
      const cx = gx + 17;
      const cy = gy + 17;
      ctx.beginPath();
      ctx.moveTo(cx - 10, cy - 10); ctx.lineTo(cx + 10, cy + 10);
      ctx.moveTo(cx + 10, cy - 10); ctx.lineTo(cx - 10, cy + 10);
      ctx.stroke();
      ctx.restore();
    }

    // CLIP card.
    const ca = p(t, q.clip - 0.1, 0.55);
    if (ca > 0) {
      card(ctx, 862, 330, 190, 150, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.20)', r: 16, alpha: ca,
        accent: C.pink, accentW: 3,
      });
      text(ctx, 'CLIP', 957, 402, {
        size: 48, weight: 500, color: C.pink, align: 'center', alpha: ca,
      });
      text(ctx, 'ranks', 957, 446, {
        size: 36, weight: 400, family: F.body, color: C.muted, align: 'center', alpha: ca,
      });
      arrow(ctx, gx + gw + 12, 410, 852, 410, {
        color: C.muted, width: 2.2, progress: p(t, q.clip - 0.05, 0.5), head: 11, alpha: 0.55,
      });
    }

    // Top 32.
    const ta = p(t, q.topThirtyTwo - 0.1, 0.6);
    if (ta > 0) {
      ctx.save();
      ctx.globalAlpha *= ta;
      ctx.drawImage(TOP32, 0, 0, TOP32.width, TOP32.height, 1140, 330, 320, 160);
      ctx.restore();
      text(ctx, 'top 32', 1140, 546, {
        size: 44, weight: 500, color: C.muted, alpha: ta,
      });
      arrow(ctx, 1060, 410, 1132, 410, {
        color: C.muted, width: 2.2, progress: p(t, q.topThirtyTwo - 0.1, 0.5), head: 11, alpha: 0.55,
      });
    }

    // Recipe tag.
    const ra = p(t, q.makeLot - 0.15, 0.55);
    if (ra > 0) {
      card(ctx, 540, 748, 860, 116, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.2)', r: 18, alpha: ra,
        accent: C.pink, accentW: 4,
      });
      // many -> one icon
      const ix = 590;
      const iy = 806;
      for (let j = 0; j < 3; j++) {
        for (let i = 0; i < 3; i++) {
          ctx.fillStyle = i === 1 && j === 1 ? C.pink : 'rgba(205,214,244,0.45)';
          ctx.globalAlpha = ra * (0.5 + (i + j) * 0.05);
          ctx.beginPath();
          ctx.arc(ix + i * 15, iy + j * 15, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = ra;
      arrow(ctx, ix + 56, iy + 15, ix + 90, iy + 15, { color: C.muted, width: 2, progress: p(t, q.makeLot + 0.3, 0.4), head: 8 });
      icon(ctx, 'check', ix + 112, iy - 8, 48, { color: C.green, width: 3.2, alpha: ra });
      text(ctx, 'make a lot, pick the best', 780, 822, {
        size: 40, weight: 500, color: C.fg, alpha: ra,
      });
    }
  },
};

// ---------------------------------------------------------------- diffusion spotlight / VAR

const varScene = {
  id: 'var',
  title: 'The older idea returns',
  start: start(15),
  end: start(17),
  draw(ctx, t) {
    const dim = p(t, q.neverDied - 0.1, 0.5);
    const leftA = 1 - 0.55 * dim;

    // Empty name slots hold the frame before the cards arrive.
    const ghostD = 0.55 * (1 - p(t, 142.35, 0.5));
    if (ghostD > 0) {
      for (let i = 0; i < 3; i++) {
        card(ctx, 180, 250 + i * 118, 560, 92, {
          fill: null, stroke: 'rgba(205,214,244,0.26)', r: 14, dash: [8, 8], alpha: ghostD,
        });
      }
    }

    // Diffusion name cards.
    const names = ['DALL·E 2', 'DALL·E 3', 'Stable Diffusion'];
    names.forEach((name, i) => {
      const a = p(t, 142.35 + i * 0.12, 0.5) * leftA;
      if (a <= 0) return;
      const y = 250 + i * 118;
      card(ctx, 180, y, 560, 92, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.16)', r: 14, alpha: a,
        accent: C.sky, accentW: 3,
      });
      text(ctx, name, 214, y + 58, {
        size: 42, weight: 500, color: C.fg, alpha: a,
      });
    });
    text(ctx, 'diffusion', 180, 210, {
      size: 44, weight: 500, color: C.sky, alpha: p(t, 142.25, 0.5) * leftA,
    });

    // Empty VAR card from the scene start; it is the right-hand anchor.
    const ghostV = 0.5 * (1 - p(t, q.var - 0.2, 0.4));
    if (ghostV > 0) {
      card(ctx, 850, 220, 830, 430, {
        fill: null, stroke: 'rgba(180,190,254,0.32)', r: 22, dash: [9, 9], alpha: ghostV,
      });
    }

    // VAR card.
    const va = p(t, q.var - 0.15, 0.6);
    if (va > 0) {
      card(ctx, 850, 220, 830, 430, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 22, alpha: va,
        accent: C.lavender, accentW: 4,
      });
      text(ctx, 'VAR', 904, 356, {
        size: 84, weight: 500, color: C.fg, alpha: va, ls: -2,
      });
      const ba = p(t, q.bestPaper - 0.1, 0.5);
      if (ba > 0) {
        text(ctx, 'NeurIPS 2024', 904, 426, {
          size: 42, weight: 400, family: F.body, color: C.lavender, alpha: va * ba,
        });
        text(ctx, 'Best Paper', 904, 480, {
          size: 42, weight: 500, color: C.fg, alpha: va * ba,
        });
      }
      // Empty frames for the coarse-to-fine strip.
      const ghostStrip = 0.5 * (1 - p(t, q.blurry - 0.2, 0.4));
      if (ghostStrip > 0) {
        for (let i = 0; i < 4; i++) {
          card(ctx, 904 + i * 144, 506, 126, 126, {
            fill: null, stroke: 'rgba(205,214,244,0.24)', r: 10, dash: [7, 7], alpha: va * ghostStrip,
          });
        }
      }
    }

    // Coarse-to-fine strip, inside the VAR card.
    const stripA = p(t, q.blurry - 0.15, 0.55);
    if (stripA > 0) {
      const frames = [CAT_STEPS[0], CAT_STEPS[1], CAT_STEPS[2], CAT_A];
      frames.forEach((img, i) => {
        const x = 904 + i * 144;
        const a = stripA * p(t, q.blurry - 0.15 + i * 0.22, 0.4);
        drawPicture(ctx, img, x, 506, 126, 126, {
          alpha: a, radius: 10, borderColor: 'rgba(205,214,244,0.16)', pixelated: i < 3,
        });
        if (i < 3) {
          arrow(ctx, x + 130, 569, x + 142, 569, {
            color: C.dim, width: 2, progress: a, head: 7, alpha: a,
          });
        }
      });
    }

    const winA = p(t, q.beat - 0.15, 0.55);
    if (winA > 0) {
      pill(ctx, 904, 714, 'authors report a win', {
        size: 36, color: C.green, bg: 'rgba(166,227,161,0.10)', padX: 16, padY: 8, alpha: winA,
      });
      sourceTag(ctx, 'ImageNet 256 · class-based, not text-to-image', 904, 784, {
        alpha: winA * 0.95,
      });
    }
  },
};

// ---------------------------------------------------------------- GPT-4o pipeline

const gpt4o = {
  id: 'gpt4o',
  title: 'Suspected diffusion step',
  start: start(17),
  end: start(18),
  draw(ctx, t) {
    // Timeline of the story so far.
    const ta = p(t, 161.9, 0.5);
    line(ctx, 220, 300, 1680, 300, {
      color: 'rgba(205,214,244,0.28)', width: 2, alpha: ta, rough: 0,
    });
    const marks = [
      { x: 360, label: '2021', at: 161.9 },
      { x: 680, label: '2022', at: 161.9 },
      { x: 1000, label: '2024', at: 161.9 },
      { x: 1320, label: 'Mar 2025', at: q.march - 0.05 },
    ];
    marks.forEach((m) => {
      const a = p(t, m.at, 0.45);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.fillStyle = m.label === 'Mar 2025' ? C.lavender : C.dim;
      ctx.beginPath();
      ctx.arc(m.x, 300, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      text(ctx, m.label, m.x, 354, {
        size: 36, weight: 400, family: F.body,
        color: m.label === 'Mar 2025' ? C.lavender : C.dim,
        align: 'center', alpha: a,
      });
    });

    // Empty pipeline card holds the lower frame.
    const ghostP = 0.5 * (1 - p(t, q.gpt4o - 0.15, 0.4));
    if (ghostP > 0) {
      card(ctx, 260, 452, 1400, 340, {
        fill: null, stroke: 'rgba(205,214,244,0.28)', r: 22, dash: [10, 9], alpha: ghostP,
      });
    }

    // Pipeline card.
    const ca = p(t, q.gpt4o - 0.1, 0.55);
    if (ca <= 0) return;
    card(ctx, 260, 452, 1400, 340, {
      fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 22, alpha: ca,
    });

    // prompt
    card(ctx, 310, 548, 190, 110, {
      fill: C.well, stroke: 'rgba(205,214,244,0.16)', r: 12, alpha: ca,
    });
    text(ctx, 'prompt', 405, 614, {
      size: 36, weight: 400, family: F.body, color: C.muted, align: 'center', alpha: ca,
    });
    arrow(ctx, 506, 603, 590, 603, {
      color: C.muted, width: 2.4, progress: p(t, 166.8, 0.5), head: 11, alpha: ca,
    });

    // GPT-4o
    card(ctx, 596, 528, 300, 150, {
      fill: C.surface2, stroke: 'rgba(205,214,244,0.28)', r: 16, alpha: ca,
      accent: C.sky, accentW: 4,
    });
    text(ctx, 'GPT-4o', 746, 610, {
      size: 54, weight: 500, color: C.fg, align: 'center', alpha: ca,
    });
    arrow(ctx, 902, 603, 986, 603, {
      color: C.muted, width: 2.4, progress: p(t, 167.3, 0.5), head: 11, alpha: ca,
    });

    // image
    card(ctx, 992, 548, 190, 110, {
      fill: C.well, stroke: 'rgba(205,214,244,0.16)', r: 12, alpha: ca,
    });
    drawPicture(ctx, CAT_A, 1042, 558, 90, 90, { alpha: ca, radius: 8, border: false });
    text(ctx, 'image', 1087, 690, {
      size: 36, weight: 400, family: F.body, color: C.muted, align: 'center', alpha: ca,
    });

    const aa = p(t, q.auto - 0.1, 0.5);
    if (aa > 0) {
      text(ctx, 'OpenAI says: autoregressive', 596, 728, {
        size: 40, weight: 500, color: C.sky, alpha: ca * aa,
      });
    }

    // dashed suspected diffusion step at the very end
    const sa = p(t, q.suspected - 0.3, 0.55);
    if (sa > 0) {
      card(ctx, 1240, 518, 360, 170, {
        fill: 'rgba(249,226,175,0.06)', stroke: C.yellow, r: 16, dash: [9, 8], alpha: ca * sa * 0.95,
      });
      text(ctx, 'diffusion step?', 1420, 586, {
        size: 40, weight: 500, color: C.yellow, align: 'center', alpha: ca * sa,
      });
      text(ctx, 'at the very end', 1420, 636, {
        size: 36, weight: 400, family: F.body, color: C.muted, align: 'center', alpha: ca * sa,
      });
      arrow(ctx, 1188, 603, 1232, 603, {
        color: C.yellow, width: 2.2, progress: p(t, q.suspected - 0.2, 0.5), head: 11, alpha: ca * sa * 0.8,
      });
    }

    const ha = p(t, q.hold - 0.1, 0.45);
    if (ha > 0) {
      pill(ctx, 1420, 470, 'remember this', {
        size: 36, color: C.yellow, bg: 'rgba(249,226,175,0.10)', padX: 14, padY: 6,
        align: 'center', alpha: ca * ha,
      });
    }
  },
};

export default [older, sentence, candidates, varScene, gpt4o];
