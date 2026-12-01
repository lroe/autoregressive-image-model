import {
  W, H, C, F, text, measure, card, pill, icon, p, pe, enter, away, line, arrow,
  bracket, leader, underline, count, rr, clamp, lerp, easeInOut, easeOutCubic,
  drawPicture, sourceTag, hbar, CAT_A, CAT_B, CAT_C, CAT_STEPS,
} from '../kit.js';
import { at, start, end } from '../data/timeline.js';

const q = {
  ceiling: at('sets the ceiling', 30),
  fine: at('fine detail', 30),
  win: at('sounds like a win', 31),
  closely: at('look closely', 31),
  catch: at('a catch', 31),
  gpt: at('gpt image two', 32),
  nano: at('nano banana pro', 32),
  genEval: at('gen eval', 32),
  scoreN: at('ninety two point eight six', 32),
  scoreG: at('eighty nine', 32),
  checks: at('right objects', 32),
  tenRows: at('ten rows', 32),
  seven: at('top in seven', 32),
  column: at('column label', 33),
  visual: at('visual creation', 33),
  footnote: at('footnote', 33),
  bestAcross: at('best across', 33),
  drawOnce: at("doesn't just draw once", 34),
  several: at('several candidates', 34),
  judge: at('picks the best one', 34),
  genEval2: at('gen eval two', 34),
  from: at('thirty one point seven one', 34),
  to: at('fifty two point five six', 34),
  sameGen: at('same image generator', 34),
  familiar: at('sound familiar', 35),
  studio: at('photo studio', 35),
  studioResult: at('studio\'s result', 35),
  headline: at('headline numbers', 36),
  eval2: at('gen eval two', 36),
  score81: at('eighty one', 36),
  score65: at('sixty five point four three', 36),
  loses: at('loses three', 36),
  own: at('nvidia\'s own measuring', 36),
  four: at('four of', 37),
  empty: at('empty cell', 37),
  oneRival: at('one competitor', 37),
  copy: at('can\'t just copy', 38),
  planner: at('planner', 38),
  visualJudge: at('visual judge', 38),
  visionCode: at('vision code', 38),
  clearance: at('legal clearance', 38),
  catchOne: at('catch one', 39),
  catchTwo: at('catch two', 39),
  license: at('license', 39),
  noncommercial: at('non commercial', 39),
  product: at('build a product', 39),
};

// ---------------------------------------------------------------- ceiling / look closer

const ceiling = {
  id: 'ceiling',
  title: 'The translator sets the ceiling',
  start: start(30),
  end: start(32),
  draw(ctx, t) {
    const imgsA = p(t, 326.0, 0.5) * (1 - p(t, 335.8, 0.4));
    if (imgsA > 0) {
      drawPicture(ctx, CAT_A, 240, 260, 360, 360, {
        alpha: imgsA, radius: 18, borderColor: 'rgba(205,214,244,0.2)',
      });
      drawPicture(ctx, CAT_STEPS[1], 720, 260, 360, 360, {
        alpha: imgsA, radius: 18, borderColor: 'rgba(205,214,244,0.2)', pixelated: true,
      });
      const la = p(t, q.fine - 0.1, 0.5);
      text(ctx, 'detail kept', 420, 670, {
        size: 36, weight: 400, family: F.body, color: C.green, align: 'center', alpha: imgsA * la,
      });
      text(ctx, 'detail lost', 900, 670, {
        size: 36, weight: 400, family: F.body, color: C.red, align: 'center', alpha: imgsA * la,
      });

      // ceiling line
      const ca = p(t, q.ceiling - 0.1, 0.55);
      if (ca > 0) {
        line(ctx, 220, 220, 1100, 220, {
          color: C.yellow, width: 2.2, alpha: imgsA * ca, dash: [10, 8], rough: 0,
        });
        text(ctx, 'ceiling', 1130, 230, {
          size: 40, weight: 500, color: C.yellow, alpha: imgsA * ca,
        });
      }

      const ra = p(t, q.fine - 0.1, 0.5);
      if (ra > 0) {
        ctx.save();
        ctx.globalAlpha *= imgsA * ra;
        ctx.strokeStyle = C.red;
        ctx.lineWidth = 2.6;
        ctx.setLineDash([7, 6]);
        ctx.beginPath();
        ctx.arc(943, 457, 72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
    }

    // Results table silhouette.
    const tA = p(t, 336.8, 0.55);
    if (tA > 0) {
      card(ctx, 510, 240, 900, 480, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 22, alpha: tA,
      });
      // header row
      ctx.save();
      ctx.globalAlpha *= tA;
      for (let i = 0; i < 3; i++) {
        rr(ctx, 560 + i * 280, 300, 240, 50, 6);
        ctx.fillStyle = 'rgba(205,214,244,0.18)';
        ctx.fill();
      }
      for (let j = 0; j < 4; j++) {
        for (let i = 0; i < 3; i++) {
          rr(ctx, 560 + i * 280, 380 + j * 76, 240, 34, 5);
          ctx.fillStyle = 'rgba(205,214,244,0.10)';
          ctx.fill();
        }
      }
      ctx.restore();

      const ta = p(t, 339.3, 0.5);
      if (ta > 0) {
        pill(ctx, 760, 572, 'a catch', {
          size: 40, color: C.red, bg: 'rgba(243,139,168,0.12)', padX: 18, padY: 8,
          align: 'center', alpha: ta,
        });
      }
      const ga = p(t, q.closely - 0.1, 0.5);
      if (ga > 0) {
        icon(ctx, 'search', 1180, 300, 64, { color: C.muted, alpha: ga * tA, width: 3 });
      }
      text(ctx, 'read the small print', 960, 686, {
        size: 36, weight: 400, family: F.body, color: C.dim, align: 'center', alpha: tA * ga,
      });
    }
  },
};

// ---------------------------------------------------------------- GenEval

const geneval = {
  id: 'geneval',
  title: 'Seven of ten',
  start: start(32),
  end: start(33),
  draw(ctx, t) {
    const ghostRivals = 0.5 * (1 - p(t, 345.1, 0.45));
    if (ghostRivals > 0) {
      card(ctx, 720, 230, 440, 100, {
        fill: null, stroke: 'rgba(205,214,244,0.26)', r: 14, dash: [8, 8], alpha: ghostRivals,
      });
      card(ctx, 1220, 230, 440, 100, {
        fill: null, stroke: 'rgba(205,214,244,0.26)', r: 14, dash: [8, 8], alpha: ghostRivals,
      });
    }
    const cards = [
      { x: 220, label: 'NVIDIA', color: C.mauve, at: q.gpt - 0.1 },
      { x: 720, label: 'GPT Image 2', color: C.fg, at: q.gpt + 0.1 },
      { x: 1220, label: 'Nano Banana Pro', color: C.fg, at: q.nano - 0.1 },
    ];
    cards.forEach((c, i) => {
      const a = p(t, i === 0 ? 341.0 : c.at, 0.5);
      if (a <= 0) return;
      card(ctx, c.x, 230, 440, 100, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.16)', r: 14, alpha: a,
        accent: c.color, accentW: 3,
      });
      text(ctx, c.label, c.x + 220, 292, {
        size: 40, weight: 500, color: c.color, align: 'center', alpha: a,
      });
    });

    const ta = p(t, q.genEval - 0.1, 0.5);
    text(ctx, 'GenEval', 960, 408, {
      size: 48, weight: 500, color: C.fg, align: 'center', alpha: ta,
    });

    const na = p(t, q.scoreN - 0.1, 0.6);
    if (na > 0) {
      text(ctx, '92.86', 700, 536, {
        size: 96, weight: 500, color: C.mauve, align: 'center', alpha: na, ls: -3,
      });
      text(ctx, 'NVIDIA', 700, 584, {
        size: 36, weight: 400, family: F.body, color: C.muted, align: 'center', alpha: na,
      });
    }
    const va = p(t, 350.9, 0.5);
    text(ctx, 'vs', 960, 536, {
      size: 44, weight: 400, family: F.body, color: C.dim, align: 'center', alpha: va,
    });
    const ga = p(t, q.scoreG - 0.1, 0.6);
    if (ga > 0) {
      text(ctx, '89', 1220, 536, {
        size: 96, weight: 500, color: C.fg, align: 'center', alpha: ga, ls: -3,
      });
      text(ctx, 'against', 1220, 584, {
        size: 36, weight: 400, family: F.body, color: C.muted, align: 'center', alpha: ga,
      });
    }

    const ca = p(t, q.checks - 0.1, 0.5);
    if (ca > 0) {
      text(ctx, 'objects · counts · colors', 960, 640, {
        size: 36, weight: 400, family: F.body, color: C.dim, align: 'center', alpha: ca,
      });
    }

    // Ten-row scoreboard.
    const da = p(t, q.tenRows - 0.1, 0.5);
    if (da > 0) {
      text(ctx, '10 rows', 620, 760, {
        size: 36, weight: 400, family: F.body, color: C.muted, align: 'right', alpha: da,
      });
      const wins = p(t, q.seven - 0.1, 0.5);
      for (let i = 0; i < 10; i++) {
        const on = i < 7;
        const a = da * (on ? 0.35 + 0.65 * wins : 0.35);
        ctx.save();
        ctx.globalAlpha *= a;
        ctx.fillStyle = on ? C.mauve : C.surface;
        ctx.strokeStyle = on ? C.mauve : 'rgba(205,214,244,0.26)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(680 + i * 50, 746, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      text(ctx, '7 wins', 1220, 760, {
        size: 40, weight: 500, color: C.mauve, alpha: da * wins,
      });
    }
  },
};

// ---------------------------------------------------------------- column label

const column = {
  id: 'column-label',
  title: 'The column label',
  start: start(33),
  end: start(34),
  draw(ctx, t) {
    const ha = p(t, 362.8, 0.55);
    card(ctx, 300, 214, 1320, 226, {
      fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 20, alpha: ha,
    });
    // a row of table cells under the header
    ctx.save();
    ctx.globalAlpha *= ha;
    for (let i = 0; i < 5; i++) {
      rr(ctx, 340 + i * 248, 360, 220, 46, 6);
      ctx.fillStyle = 'rgba(205,214,244,0.10)';
      ctx.fill();
    }
    ctx.restore();

    const la = p(t, q.column - 0.1, 0.5);
    if (la > 0) {
      card(ctx, 340, 266, 1240, 76, {
        fill: 'rgba(245,194,231,0.06)', stroke: 'rgba(245,194,231,0.55)', r: 10,
        dash: [8, 7], alpha: la,
      });
      bracket(ctx, 350, 1570, 250, {
        color: C.pink, width: 2, alpha: la * 0.7, progress: la, tick: 10,
      });
      text(ctx, 'column label', 960, 238, {
        size: 36, weight: 400, family: F.body, color: C.pink, align: 'center', alpha: la,
      });
    }

    const na = p(t, q.visual - 0.1, 0.5);
    if (na > 0) {
      text(ctx, 'Nemotron Labs Visual Creation', 960, 318, {
        size: 48, weight: 500, color: C.fg, align: 'center', alpha: na,
      });
    }

    // The system inside the label.
    const sa = p(t, 369.3, 0.55);
    if (sa > 0) {
      card(ctx, 520, 486, 880, 214, {
        fill: C.well, stroke: 'rgba(245,194,231,0.35)', r: 16, dash: [9, 8], alpha: sa,
      });
      card(ctx, 570, 540, 300, 100, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.2)', r: 12, alpha: sa,
      });
      card(ctx, 1050, 540, 300, 100, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.2)', r: 12, alpha: sa,
      });
      text(ctx, 'image model', 720, 602, {
        size: 36, weight: 400, family: F.body, color: C.fg, align: 'center', alpha: sa,
      });
      text(ctx, 'judge', 1200, 602, {
        size: 36, weight: 400, family: F.body, color: C.fg, align: 'center', alpha: sa,
      });
      text(ctx, '+', 960, 606, {
        size: 44, weight: 500, color: C.pink, align: 'center', alpha: sa,
      });
      text(ctx, 'the whole system', 960, 676, {
        size: 40, weight: 500, color: C.pink, align: 'center', alpha: sa,
      });
    }

    // Footnote.
    const fa = p(t, q.footnote - 0.1, 0.5);
    if (fa > 0) {
      card(ctx, 300, 760, 1320, 100, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.16)', r: 14, alpha: fa,
      });
      text(ctx, 'best across the setups they tested', 340, 822, {
        size: 36, weight: 400, family: F.body, color: C.muted, alpha: fa * p(t, q.bestAcross - 0.05, 0.5),
      });
      text(ctx, 'footnote', 1520, 822, {
        size: 36, weight: 400, family: F.body, color: C.dim, align: 'right', alpha: fa,
      });
    }
  },
};

// ---------------------------------------------------------------- candidates + judge

const judge = {
  id: 'judge',
  title: 'Several candidates, one pick',
  start: start(34),
  end: start(35),
  draw(ctx, t) {
    // Empty pipeline slots hold the frame before each beat.
    const ghostJ = 0.75 * (1 - p(t, q.drawOnce - 0.1, 0.45));
    if (ghostJ > 0) {
      for (let i = 0; i < 4; i++) {
        card(ctx, 710 + (i % 2) * 104, 280 + Math.floor(i / 2) * 104, 96, 96, {
          fill: null, stroke: 'rgba(205,214,244,0.4)', r: 10, dash: [8, 7], alpha: ghostJ,
        });
      }
      card(ctx, 980, 300, 220, 100, {
        fill: null, stroke: 'rgba(166,227,161,0.42)', r: 12, dash: [8, 7], alpha: ghostJ,
      });
      card(ctx, 1260, 280, 220, 220, {
        fill: null, stroke: 'rgba(166,227,161,0.42)', r: 16, dash: [8, 7], alpha: ghostJ,
      });
    }
    const a1 = p(t, q.drawOnce - 0.1, 0.5);
    const nodes = [
      { x: 180, w: 180, label: 'prompt' },
      { x: 420, w: 230, label: 'image model' },
    ];
    nodes.forEach((n, i) => {
      const a = a1 * p(t, q.drawOnce - 0.1 + i * 0.1, 0.4);
      card(ctx, n.x, 300, n.w, 100, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 12, alpha: a,
      });
      text(ctx, n.label, n.x + n.w / 2, 362, {
        size: 36, weight: 400, family: F.body, color: C.fg, align: 'center', alpha: a,
      });
    });
    arrow(ctx, 370, 350, 408, 350, { color: C.muted, width: 2, progress: a1, head: 9, alpha: 0.6 });

    const ca = p(t, q.several - 0.1, 0.5);
    if (ca > 0) {
      const imgs = [CAT_A, CAT_B, CAT_C, CAT_A];
      for (let i = 0; i < 4; i++) {
        const x = 710 + (i % 2) * 104;
        const y = 280 + Math.floor(i / 2) * 104;
        const a = ca * p(t, q.several - 0.1 + i * 0.08, 0.4);
        drawPicture(ctx, imgs[i], x, y, 96, 96, {
          alpha: a, radius: 10, borderColor: i === 3 ? C.green : 'rgba(205,214,244,0.18)',
        });
      }
      arrow(ctx, 660, 350, 700, 350, { color: C.muted, width: 2, progress: ca, head: 9, alpha: 0.6 });
      text(ctx, 'several candidates', 806, 514, {
        size: 36, weight: 400, family: F.body, color: C.muted, align: 'center', alpha: ca,
      });
    }

    const ja = p(t, q.judge - 0.1, 0.5);
    if (ja > 0) {
      card(ctx, 980, 300, 220, 100, {
        fill: C.surface2, stroke: 'rgba(166,227,161,0.4)', r: 12, alpha: ja,
        accent: C.green, accentW: 3,
      });
      text(ctx, 'judge', 1090, 362, {
        size: 40, weight: 500, color: C.green, align: 'center', alpha: ja,
      });
      arrow(ctx, 930, 350, 970, 350, { color: C.muted, width: 2, progress: ja, head: 9, alpha: 0.6 });
      // check the chosen candidate
      icon(ctx, 'check', 866, 464, 42, { color: C.green, alpha: ja, width: 3.4 });
      arrow(ctx, 1210, 350, 1248, 350, { color: C.muted, width: 2, progress: ja, head: 9, alpha: 0.6 });
    }

    const fa = p(t, 382.45, 0.5);
    if (fa > 0) {
      drawPicture(ctx, CAT_A, 1260, 280, 220, 220, {
        alpha: fa, radius: 16, borderColor: 'rgba(166,227,161,0.4)',
      });
      text(ctx, 'final', 1370, 540, {
        size: 36, weight: 400, family: F.body, color: C.muted, align: 'center', alpha: fa,
      });
    }

    // GenEval2 lift.
    const ga = p(t, q.genEval2 - 0.1, 0.55);
    if (ga > 0) {
      card(ctx, 300, 690, 1320, 190, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 18, alpha: ga,
        accent: C.pink, accentW: 4,
      });
      text(ctx, 'GenEval2', 340, 750, {
        size: 40, weight: 500, color: C.pink, alpha: ga,
      });
      text(ctx, '31.71', 600, 824, {
        size: 64, weight: 500, color: C.fg, alpha: ga, ls: -1,
      });
      const fa2 = p(t, q.from - 0.1, 0.5);
      text(ctx, '→', 790, 818, {
        size: 44, weight: 400, family: F.body, color: C.muted, align: 'center', alpha: ga * fa2,
      });
      text(ctx, '52.56', 920, 824, {
        size: 64, weight: 500, color: C.pink, alpha: ga * p(t, q.to - 0.1, 0.5), ls: -1,
      });
      text(ctx, 'same image generator', 1110, 812, {
        size: 36, weight: 400, family: F.body, color: C.muted, alpha: ga * p(t, q.sameGen - 0.1, 0.5),
      });
    }
  },
};

// ---------------------------------------------------------------- studio

const studio = {
  id: 'studio',
  title: 'The studio, not the camera',
  start: start(35),
  end: start(36),
  draw(ctx, t) {
    // Ghost funnel holds the upper right before its cue.
    const ghostF = 0.5 * (1 - p(t, 394.7, 0.45));
    if (ghostF > 0) {
      card(ctx, 1100, 260, 620, 130, {
        fill: null, stroke: 'rgba(245,194,231,0.28)', r: 14, dash: [9, 8], alpha: ghostF,
      });
    }
    // Recipe tag.
    const ra = p(t, q.familiar - 0.15, 0.55);
    if (ra > 0) {
      card(ctx, 180, 200, 700, 116, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.2)', r: 18, alpha: ra,
        accent: C.pink, accentW: 4,
      });
      const ix = 230;
      const iy = 258;
      for (let j = 0; j < 3; j++) {
        for (let i = 0; i < 3; i++) {
          ctx.save();
          ctx.globalAlpha *= ra;
          ctx.fillStyle = i === 1 && j === 1 ? C.pink : 'rgba(205,214,244,0.4)';
          ctx.beginPath();
          ctx.arc(ix + i * 15, iy + j * 15, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      arrow(ctx, ix + 54, iy + 15, ix + 86, iy + 15, { color: C.muted, width: 2, progress: ra, head: 8 });
      icon(ctx, 'check', ix + 104, iy - 8, 46, { color: C.green, alpha: ra, width: 3.2 });
      text(ctx, 'make a lot, pick the best', 420, 272, {
        size: 40, weight: 500, color: C.fg, alpha: ra,
      });
    }

    // Tiny funnel.
    const fa = p(t, 394.7, 0.55);
    if (fa > 0) {
      text(ctx, '512', 1100, 330, {
        size: 44, weight: 500, color: C.sky, alpha: fa,
      });
      // 4 x 2 dots
      for (let i = 0; i < 8; i++) {
        ctx.save();
        ctx.globalAlpha *= fa;
        ctx.fillStyle = C.current;
        ctx.beginPath();
        ctx.arc(1190 + (i % 4) * 26, 300 + Math.floor(i / 4) * 26, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      card(ctx, 1310, 270, 140, 80, {
        fill: C.surface, stroke: 'rgba(245,194,231,0.4)', r: 10, alpha: fa,
      });
      text(ctx, 'CLIP', 1380, 320, {
        size: 36, weight: 500, color: C.pink, align: 'center', alpha: fa,
      });
      // output dots
      for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.globalAlpha *= fa;
        ctx.fillStyle = C.pink;
        ctx.beginPath();
        ctx.arc(1500 + i * 24, 310, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      text(ctx, '32', 1610, 330, {
        size: 44, weight: 500, color: C.pink, alpha: fa,
      });
      text(ctx, '512 → 32', 1100, 380, {
        size: 36, weight: 400, family: F.body, color: C.dim, alpha: fa,
      });
    }

    // Empty contact sheet and funnel hold the lower/right frame.
    const ghostS = 0.75 * (1 - p(t, q.studio - 0.1, 0.45));
    if (ghostS > 0) {
      for (let i = 0; i < 6; i++) {
        const x = 300 + (i % 3) * 172;
        const y = 470 + Math.floor(i / 3) * 172;
        card(ctx, x, y, 160, 160, {
          fill: null, stroke: 'rgba(205,214,244,0.4)', r: 12, dash: [8, 7], alpha: ghostS,
        });
      }
    }

    // Contact sheet.
    const sa = p(t, q.studio - 0.1, 0.55);
    if (sa > 0) {
      text(ctx, 'photo studio', 300, 438, {
        size: 40, weight: 500, color: C.fg, alpha: sa,
      });
      const imgs = [CAT_A, CAT_B, CAT_C, CAT_A, CAT_B, CAT_C];
      for (let i = 0; i < 6; i++) {
        const x = 300 + (i % 3) * 172;
        const y = 470 + Math.floor(i / 3) * 172;
        drawPicture(ctx, imgs[i], x, y, 160, 160, {
          alpha: sa * p(t, q.studio - 0.1 + i * 0.08, 0.4),
          radius: 12, borderColor: 'rgba(205,214,244,0.2)',
        });
      }
      const ca = p(t, 401.8, 0.5);
      if (ca > 0) {
        ctx.save();
        ctx.globalAlpha *= sa * ca;
        ctx.strokeStyle = C.green;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(730, 550, 64, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Studio result / camera.
    const sra = p(t, q.studioResult - 0.15, 0.55);
    if (sra > 0) {
      text(ctx, 'the studio’s result', 300, 880, {
        size: 44, weight: 500, color: C.green, alpha: sra,
      });
      icon(ctx, 'camera', 1300, 510, 180, { color: C.muted, alpha: sra, width: 3 });
      text(ctx, 'not the camera’s', 1390, 750, {
        size: 40, weight: 500, color: C.red, align: 'center', alpha: sra,
      });
    }
  },
};

// ---------------------------------------------------------------- GenEval2 / losses

const losses = {
  id: 'losses',
  title: 'GenEval2',
  start: start(36),
  end: start(37),
  draw(ctx, t) {
    const ha = p(t, 406.1, 0.5) * (1 - p(t, q.eval2 - 0.05, 0.4));
    if (ha > 0) {
      text(ctx, 'headline numbers', 300, 320, {
        size: 44, weight: 500, color: C.muted, alpha: ha,
      });
    }
    const ta = p(t, q.eval2 - 0.1, 0.55);
    text(ctx, 'GenEval2', 300, 300, {
      size: 48, weight: 500, color: C.fg, alpha: ta,
    });

    // Ghost bars.
    const ghost = 0.7 * (1 - p(t, q.score81 - 0.15, 0.4));
    if (ghost > 0) {
      for (const y of [390, 520]) {
        card(ctx, 360, y, 1100, 64, {
          fill: null, stroke: 'rgba(205,214,244,0.4)', r: 8, dash: [9, 8], alpha: ghost,
        });
      }
    }

    const g1 = p(t, q.score81 - 0.1, 0.75);
    if (g1 > 0) {
      text(ctx, 'GPT Image 2', 336, 432, {
        size: 40, weight: 400, family: F.body, color: C.fg, align: 'right', alpha: g1,
      });
      hbar(ctx, 360, 390, 1100, 64, 81 / 100, { color: C.sky, alpha: g1, r: 8, bg: 'rgba(205,214,244,0.04)' });
      text(ctx, '81.00', 360 + 891 + 18, 434, {
        size: 48, weight: 500, color: C.sky, alpha: g1,
      });
    }
    const g2 = p(t, q.score65 - 0.1, 0.75);
    if (g2 > 0) {
      text(ctx, 'NVIDIA', 336, 562, {
        size: 40, weight: 400, family: F.body, color: C.fg, align: 'right', alpha: g2,
      });
      hbar(ctx, 360, 520, 1100, 64, 65.43 / 100, { color: C.mauve, alpha: g2, r: 8, bg: 'rgba(205,214,244,0.04)' });
      text(ctx, '65.43', 360 + 720 + 18, 564, {
        size: 48, weight: 500, color: C.mauve, alpha: g2,
      });
    }
    text(ctx, 'higher is better', 300, 636, {
      size: 36, weight: 400, family: F.body, color: C.dim, alpha: p(t, 413.0, 0.5),
    });

    const da = p(t, q.loses - 0.1, 0.5);
    if (da > 0) {
      for (let i = 0; i < 10; i++) {
        const loss = i < 3;
        ctx.save();
        ctx.globalAlpha *= da;
        ctx.fillStyle = loss ? C.red : C.mauve;
        ctx.beginPath();
        ctx.arc(390 + i * 50, 726, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      text(ctx, 'loses 3 of 10', 390, 790, {
        size: 40, weight: 500, color: C.fg, alpha: da,
      });
    }

    const oa = p(t, 418.5, 0.5);
    if (oa > 0) {
      card(ctx, 920, 840, 700, 96, {
        fill: C.surface, stroke: 'rgba(250,179,135,0.35)', r: 12, alpha: oa,
        accent: C.peach, accentW: 3,
      });
      text(ctx, 'NVIDIA’s own measuring', 950, 882, {
        size: 36, weight: 500, color: C.peach, alpha: oa,
      });
      text(ctx, 'not independent testing', 950, 918, {
        size: 36, weight: 400, family: F.body, color: C.muted, alpha: oa,
      });
    }
  },
};

// ---------------------------------------------------------------- four of seven / setup

const setup = {
  id: 'setup',
  title: 'The full setup',
  start: start(37),
  end: start(39),
  draw(ctx, t) {
    const tA = p(t, q.four - 0.1, 0.5);
    const dim = p(t, q.copy - 0.1, 0.5);
    const tableA = tA * (1 - 0.55 * dim);

    // Seven-row mini table.
    if (tableA > 0) {
      card(ctx, 180, 230, 940, 500, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.16)', r: 18, alpha: tableA,
      });
      const heads = ['NVIDIA', 'GPT Image 2', 'Nano Banana Pro'];
      heads.forEach((h, i) => {
        text(ctx, h, 210 + i * 300, 292, {
          size: 36, weight: 400, family: F.body, color: C.muted, alpha: tableA,
        });
      });
      const empties = [[0, 2], [2, 1], [4, 1], [5, 2]];
      for (let r = 0; r < 7; r++) {
        const y = 340 + r * 48;
        ctx.save();
        ctx.globalAlpha *= tableA;
        ctx.strokeStyle = 'rgba(205,214,244,0.10)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(200, y + 20);
        ctx.lineTo(1060, y + 20);
        ctx.stroke();
        ctx.restore();
        icon(ctx, 'check', 226, y - 2, 34, { color: C.mauve, alpha: tableA, width: 3 });
        for (let c = 1; c < 3; c++) {
          const isE = empties.some(([rr, cc]) => rr === r && cc === c);
          if (isE) {
            const ea = p(t, q.empty - 0.1, 0.5);
            ctx.save();
            ctx.globalAlpha *= tableA * (0.4 + 0.6 * ea);
            ctx.strokeStyle = C.pink;
            ctx.lineWidth = 2;
            rr(ctx, 506 + (c - 1) * 300, y - 8, 60, 36, 6);
            ctx.stroke();
            text(ctx, '—', 536 + (c - 1) * 300, y + 18, {
              size: 36, weight: 400, family: F.body, color: C.pink, align: 'center', alpha: 1,
            });
            ctx.restore();
          } else {
            icon(ctx, 'check', 536 + (c - 1) * 300, y - 2, 34, {
              color: 'rgba(205,214,244,0.55)', alpha: tableA, width: 3,
            });
          }
        }
      }
      text(ctx, '4 of 7 wins: only one rival listed', 180, 800, {
        size: 40, weight: 500, color: C.pink, alpha: tA * p(t, q.oneRival - 0.1, 0.5),
      });
    }

    // Empty system slot.
    const ghostSys = 0.45 * (1 - p(t, q.copy - 0.1, 0.45));
    if (ghostSys > 0) {
      card(ctx, 1140, 230, 660, 370, {
        fill: null, stroke: 'rgba(205,214,244,0.28)', r: 18, dash: [10, 9], alpha: ghostSys,
      });
    }

    // Four services: planner, image model, visual judge, Vision Code.
    const da = p(t, q.copy - 0.1, 0.55);
    if (da > 0) {
      card(ctx, 1140, 230, 660, 370, {
        fill: C.well, stroke: 'rgba(205,214,244,0.3)', r: 18, dash: [10, 9], alpha: da,
      });
      text(ctx, 'full system', 1160, 216, {
        size: 36, weight: 400, family: F.body, color: C.dim, alpha: da,
      });
      // planner + tag
      card(ctx, 1160, 290, 260, 100, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 10, alpha: da,
      });
      text(ctx, 'planner', 1290, 342, {
        size: 40, weight: 500, color: C.fg, align: 'center', alpha: da,
      });
      const pa = p(t, q.planner - 0.05, 0.5);
      text(ctx, 'you supply', 1290, 380, {
        size: 36, weight: 400, family: F.body, color: C.peach, align: 'center', alpha: da * pa,
      });
      // image model
      card(ctx, 1460, 290, 260, 100, {
        fill: C.surface, stroke: 'rgba(203,166,247,0.4)', r: 10, alpha: da,
        accent: C.mauve, accentW: 3,
      });
      text(ctx, 'image model', 1590, 350, {
        size: 40, weight: 500, color: C.fg, align: 'center', alpha: da,
      });
      // visual judge + tag
      card(ctx, 1160, 420, 260, 110, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 10, alpha: da,
      });
      text(ctx, 'visual judge', 1290, 470, {
        size: 40, weight: 500, color: C.fg, align: 'center', alpha: da,
      });
      const va = p(t, q.visualJudge - 0.05, 0.5);
      text(ctx, 'you supply', 1290, 510, {
        size: 36, weight: 400, family: F.body, color: C.peach, align: 'center', alpha: da * va,
      });
      // Vision Code
      const codeA = p(t, q.visionCode - 0.1, 0.5);
      if (codeA > 0) {
        card(ctx, 1460, 420, 260, 140, {
          fill: C.surface, stroke: 'rgba(205,214,244,0.2)', r: 10, alpha: da * codeA,
          dash: [7, 6],
        });
        icon(ctx, 'lock', 1480, 442, 40, { color: C.red, alpha: da * codeA, width: 3 });
        text(ctx, 'Vision Code', 1600, 474, {
          size: 40, weight: 500, color: C.muted, align: 'center', alpha: da * codeA,
        });
        const la = p(t, 439.2, 0.5);
        if (la > 0) {
          text(ctx, 'legal clearance pending', 1570, 576, {
            size: 36, weight: 400, family: F.body, color: C.red, align: 'center', alpha: da * la,
          });
        }
      }
    }
  },
};

// ---------------------------------------------------------------- catch 1 / catch 2

const catches = {
  id: 'catches',
  title: 'Catch one, catch two',
  start: start(39),
  end: start(40),
  draw(ctx, t) {
    const a1 = p(t, q.catchOne - 0.1, 0.55);
    if (a1 > 0) {
      card(ctx, 300, 220, 1320, 180, {
        fill: C.surface, stroke: 'rgba(243,139,168,0.35)', r: 20, alpha: a1,
        accent: C.red, accentW: 4,
      });
      pill(ctx, 340, 278, 'Catch 1', {
        size: 36, color: C.red, bg: 'rgba(243,139,168,0.10)', padX: 14, padY: 6, alpha: a1,
      });
      text(ctx, 'headline numbers = the whole system', 340, 344, {
        size: 44, weight: 500, color: C.fg, alpha: a1,
      });
    }

    const a2 = p(t, q.catchTwo - 0.1, 0.55);
    if (a2 > 0) {
      card(ctx, 300, 440, 1320, 260, {
        fill: C.surface, stroke: 'rgba(249,226,175,0.35)', r: 20, alpha: a2,
        accent: C.yellow, accentW: 4,
      });
      pill(ctx, 340, 498, 'Catch 2', {
        size: 36, color: C.yellow, bg: 'rgba(249,226,175,0.10)', padX: 14, padY: 6, alpha: a2,
      });
      text(ctx, 'license', 540, 512, {
        size: 44, weight: 500, color: C.fg, alpha: a2,
      });
      const na = p(t, q.noncommercial - 0.1, 0.5);
      text(ctx, 'non-commercial', 340, 592, {
        size: 64, weight: 500, color: C.yellow, alpha: a2 * na, ls: -1,
      });
      const pa = p(t, q.product - 0.1, 0.5);
      if (pa > 0) {
        pill(ctx, 340, 650, 'experiment ✓', {
          size: 36, color: C.green, bg: 'rgba(166,227,161,0.10)', padX: 14, padY: 6, alpha: a2 * pa,
        });
        pill(ctx, 700, 650, 'product ✗', {
          size: 36, color: C.red, bg: 'rgba(243,139,168,0.10)', padX: 14, padY: 6, alpha: a2 * pa,
        });
      }
    }
  },
};

export default [ceiling, geneval, column, judge, studio, losses, setup, catches];
