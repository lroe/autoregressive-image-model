import {
  W, H, C, F, text, measure, card, pill, icon, p, pe, enter, away, line, arrow,
  bracket, leader, underline, count, rr, clamp, lerp, easeInOut, easeOutCubic,
  drawPicture, sourceTag, CAT_A, CAT_B, CAT_STEPS,
} from '../kit.js';
import { at, start, end } from '../data/timeline.js';

const q = {
  smallSteps: at('more than four thousand small steps', 41),
  fifty: at('fifty big ones', 41),
  wins: at('hardware and the tricks', 41),
  finished: at('is diffusion finished', 42),
  simple: at('simple as yes or no', 42),
  no: at('no', 43),
  question: at('question itself', 43),
  blurry: at('blurry', 43),
  remember: at('remember gpt four oh', 44),
  suspected: at('suspected a diffusion step', 44),
  declined: at('declined to say', 44),
  hybrids: at('best models', 45),
  inside: at("can't see inside", 45),
  smaller: at('what nvidia', 46),
  chatbot: at('built like a chatbot', 46),
  vllm: at('serving software', 46),
  rl: at('reinforcement learning', 46),
  family: at('one family of tools', 46),
  speedq: at('whether it beats diffusion', 47),
  license: at('license limits', 47),
  anatomy: at('anatomy', 47),
  questions: at('back to my other two questions', 48),
  better: at('not proven outside', 48),
  home: at('yes', 48),
  tests: at('independent tests', 49),
  official: at('official speed number', 49),
  opens: at('license ever opens up', 49),
  notFinished: at("diffusion isn't finished", 50),
  company: at('company now', 50),
  landed: at('where i landed', 51),
  subscribe: at('hit subscribe', 51),
  thanks: at('thanks for watching', 51),
};

// ---------------------------------------------------------------- race

const race = {
  id: 'race',
  title: 'Small steps, big steps',
  start: start(41),
  end: start(42),
  draw(ctx, t) {
    // Ghost tracks hold the frame before the counts.
    card(ctx, 300, 310, 1200, 46, {
      fill: null, stroke: 'rgba(205,214,244,0.22)', r: 4, dash: [8, 7], alpha: 0.7,
    });
    card(ctx, 300, 520, 1200, 54, {
      fill: null, stroke: 'rgba(205,214,244,0.22)', r: 4, dash: [8, 7], alpha: 0.7,
    });
    text(ctx, 'autoregressive', 300, 250, {
      size: 44, weight: 500, color: C.mauve, alpha: p(t, 485.8, 0.5),
    });
    text(ctx, 'diffusion', 300, 470, {
      size: 44, weight: 500, color: C.sky, alpha: p(t, 485.8, 0.5),
    });

    // Dense ticks.
    const ta = p(t, q.smallSteps - 0.1, 1.2);
    if (ta > 0) {
      for (let i = 0; i < 200; i++) {
        const qq = clamp(ta * 1.15 - i * 0.0012);
        ctx.save();
        ctx.globalAlpha = qq * 0.85;
        ctx.fillStyle = C.mauve;
        ctx.fillRect(300 + i * 6, 310, 4.4, 46);
        ctx.restore();
      }
      text(ctx, '4,096+ small steps', 300, 402, {
        size: 36, weight: 400, family: F.body, color: C.muted, alpha: p(t, q.smallSteps, 0.5),
      });
    }

    // Fifty blocks.
    const ba = p(t, q.fifty - 0.1, 1.0);
    if (ba > 0) {
      for (let i = 0; i < 50; i++) {
        const qq = clamp(ba * 1.2 - i * 0.004);
        ctx.save();
        ctx.globalAlpha = qq;
        ctx.fillStyle = C.sky;
        rr(ctx, 300 + i * 24, 520, 22, 54, 3);
        ctx.fill();
        ctx.restore();
      }
      text(ctx, 'about 50 big steps', 300, 612, {
        size: 36, weight: 400, family: F.body, color: C.muted, alpha: p(t, q.fifty, 0.5),
      });
    }

    // Finish line and the open question.
    const fa = p(t, q.wins - 0.1, 0.5);
    if (fa > 0) {
      line(ctx, 1560, 270, 1560, 650, {
        color: 'rgba(205,214,244,0.4)', width: 2.4, dash: [10, 8], alpha: fa, rough: 0,
      });
      text(ctx, '?', 1650, 540, {
        size: 120, weight: 500, color: C.yellow, align: 'center', alpha: fa,
      });
      text(ctx, 'hardware + tricks', 1650, 610, {
        size: 36, weight: 400, family: F.body, color: C.dim, align: 'center', alpha: fa,
      });
    }
  },
};

// ---------------------------------------------------------------- no / blurry

const no = {
  id: 'no',
  title: 'No',
  start: start(42),
  end: start(44),
  draw(ctx, t) {
    const outA = 1 - 0.65 * p(t, q.no - 0.1, 0.45);
    text(ctx, 'Is diffusion finished?', 960, 280, {
      size: 72, weight: 500, color: C.fg, align: 'center', alpha: p(t, q.finished - 0.1, 0.5) * outA,
    });
    const ca = p(t, q.simple - 0.1, 0.5) * outA;
    if (ca > 0) {
      card(ctx, 720, 380, 220, 84, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.22)', r: 42, alpha: ca,
      });
      card(ctx, 1020, 380, 220, 84, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.22)', r: 42, alpha: ca,
      });
      text(ctx, 'yes', 830, 432, {
        size: 40, weight: 500, color: C.muted, align: 'center', alpha: ca,
      });
      text(ctx, 'no', 1130, 432, {
        size: 40, weight: 500, color: C.muted, align: 'center', alpha: ca,
      });
      line(ctx, 950, 422, 1010, 422, {
        color: 'rgba(205,214,244,0.25)', width: 1.6, alpha: ca, rough: 0,
      });
    }

    const na = p(t, q.no - 0.1, 0.5);
    if (na > 0) {
      text(ctx, 'No.', 960, 640, {
        size: 180, weight: 500, color: C.fg, align: 'center', alpha: na, ls: -6,
      });
    }

    const la = p(t, 501.2, 0.5);
    if (la > 0) {
      const lineA = p(t, 501.2, 0.5) * (1 - 0.6 * p(t, q.blurry, 0.5));
      text(ctx, 'diffusion', 560, 830, {
        size: 44, weight: 500, color: C.sky, alpha: la,
      });
      text(ctx, 'autoregressive', 1360, 830, {
        size: 44, weight: 500, color: C.mauve, alpha: la,
      });
      text(ctx, '?', 960, 844, {
        size: 52, weight: 500, color: C.yellow, align: 'center', alpha: la,
      });
      // a line that loses its certainty
      if (t < q.blurry) {
        line(ctx, 720, 816, 1200, 816, {
          color: 'rgba(205,214,244,0.32)', width: 1.6, alpha: lineA, rough: 0,
        });
      } else {
        for (let i = 0; i < 12; i++) {
          const segA = la * (1 - p(t, q.blurry, 0.6)) * (0.2 + 0.8 * Math.abs(Math.sin(i * 2.1)));
          line(ctx, 720 + i * 40, 816, 744 + i * 40, 816, {
            color: 'rgba(205,214,244,0.32)', width: 1.6, alpha: segA, rough: 0,
          });
        }
      }
    }
  },
};

// ---------------------------------------------------------------- black box

const blackbox = {
  id: 'blackbox',
  title: 'We cannot see inside',
  start: start(44),
  end: start(46),
  draw(ctx, t) {
    // Small GPT-4o recap.
    const ra = p(t, q.remember - 0.1, 0.55);
    if (ra > 0) {
      card(ctx, 200, 300, 620, 360, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 20, alpha: ra,
      });
      card(ctx, 250, 360, 280, 120, {
        fill: C.surface2, stroke: 'rgba(139,220,235,0.4)', r: 12, alpha: ra,
        accent: C.sky, accentW: 3,
      });
      text(ctx, 'GPT-4o', 390, 430, {
        size: 48, weight: 500, color: C.fg, align: 'center', alpha: ra,
      });
      drawPicture(ctx, CAT_A, 590, 360, 100, 100, { alpha: ra, radius: 10, border: false });
      text(ctx, 'image', 640, 500, {
        size: 36, weight: 400, family: F.body, color: C.muted, align: 'center', alpha: ra,
      });
      text(ctx, 'OpenAI says: autoregressive', 250, 560, {
        size: 36, weight: 400, family: F.body, color: C.sky, alpha: ra * p(t, 506.0, 0.5),
      });
      const sa = p(t, q.suspected - 0.3, 0.55);
      if (sa > 0) {
        card(ctx, 250, 596, 300, 46, {
          fill: 'rgba(249,226,175,0.06)', stroke: C.yellow, r: 10, dash: [7, 6], alpha: ra * sa,
        });
        text(ctx, 'diffusion step?', 400, 628, {
          size: 36, weight: 500, color: C.yellow, align: 'center', alpha: ra * sa,
        });
      }
    }

    // Empty closed box on the right.
    const ghostBox = 0.5 * (1 - p(t, q.declined - 0.15, 0.45));
    if (ghostBox > 0) {
      card(ctx, 1100, 260, 560, 440, {
        fill: null, stroke: 'rgba(249,226,175,0.28)', r: 24, dash: [11, 9], alpha: ghostBox,
      });
    }

    // The closed model.
    const ba = p(t, q.declined - 0.1, 0.55);
    if (ba <= 0) return;
    card(ctx, 1100, 260, 560, 440, {
      fill: C.well, stroke: 'rgba(249,226,175,0.4)', r: 24, alpha: ba, dash: [11, 9],
    });
    const ha = p(t, q.hybrids - 0.1, 0.5);
    if (ha > 0) {
      text(ctx, 'hybrid?', 1380, 500, {
        size: 56, weight: 500, color: C.yellow, align: 'center', alpha: ba * ha,
      });
    } else {
      text(ctx, '?', 1380, 500, {
        size: 120, weight: 500, color: C.yellow, align: 'center', alpha: ba * (1 - p(t, q.hybrids, 0.4)),
      });
    }

    const chips = [
      { label: 'diffusion', color: C.sky },
      { label: 'autoregressive', color: C.mauve },
      { label: 'a mix?', color: C.yellow },
    ];
    chips.forEach((c, i) => {
      const a = ba * p(t, q.declined - 0.1 + i * 0.1, 0.4) * (1 - p(t, q.hybrids - 0.05, 0.35));
      if (a <= 0) return;
      pill(ctx, 1020 + i * 300, 760, c.label, {
        size: 36, color: c.color, bg: 'rgba(205,214,244,0.06)', padX: 14, padY: 7,
        align: 'left', alpha: a,
      });
    });

    text(ctx, 'OpenAI declined to say', 1380, 820, {
      size: 40, weight: 400, family: F.body, color: C.muted, align: 'center',
      alpha: ba * p(t, q.declined, 0.5) * (1 - p(t, q.hybrids - 0.05, 0.4)),
    });
    text(ctx, 'we can’t see inside', 1380, 820, {
      size: 40, weight: 500, color: C.yellow, align: 'center',
      alpha: ba * p(t, q.inside - 0.1, 0.5),
    });
  },
};

// ---------------------------------------------------------------- one toolkit

const toolkit = {
  id: 'toolkit',
  title: 'One family of tools',
  start: start(46),
  end: start(47),
  draw(ctx, t) {
    const sa = p(t, q.smaller - 0.1, 0.55) * (1 - p(t, 528.4, 0.4));
    if (sa > 0) {
      text(ctx, 'smaller, but it still matters', 960, 230, {
        size: 56, weight: 500, color: C.fg, align: 'center', alpha: sa,
      });
    }

    // Empty cards + toolkit hold the lower frame.
    const ghostT = 0.75 * (1 - p(t, q.chatbot - 0.15, 0.45));
    if (ghostT > 0) {
      for (const x of [200, 720, 1240]) {
        card(ctx, x, 360, 460, 170, {
          fill: null, stroke: 'rgba(205,214,244,0.4)', r: 18, dash: [9, 8], alpha: ghostT,
        });
      }
      card(ctx, 460, 636, 1000, 120, {
        fill: null, stroke: 'rgba(205,214,244,0.4)', r: 18, dash: [9, 8], alpha: ghostT,
      });
      card(ctx, 660, 800, 300, 90, {
        fill: null, stroke: 'rgba(205,214,244,0.4)', r: 14, dash: [8, 7], alpha: ghostT,
      });
      card(ctx, 1160, 800, 300, 90, {
        fill: null, stroke: 'rgba(205,214,244,0.4)', r: 14, dash: [8, 7], alpha: ghostT,
      });
    }

    const cards = [
      { x: 200, color: C.mauve, title: 'image generator', sub: 'built like a chatbot', at: q.chatbot - 0.1 },
      { x: 720, color: C.sky, title: 'vLLM serving', sub: 'same as chatbots', at: q.vllm - 0.1 },
      { x: 1240, color: C.green, title: 'GRPO tuning', sub: 'same RL', at: q.rl - 0.1 },
    ];
    cards.forEach((c) => {
      const a = p(t, c.at, 0.5);
      if (a <= 0) return;
      card(ctx, c.x, 360, 460, 170, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 18, alpha: a,
        accent: c.color, accentW: 4,
      });
      text(ctx, c.title, c.x + 230, 442, {
        size: 40, weight: 500, color: C.fg, align: 'center', alpha: a,
      });
      text(ctx, c.sub, c.x + 230, 490, {
        size: 36, weight: 400, family: F.body, color: C.muted, align: 'center', alpha: a,
      });
    });

    const fa = p(t, q.family - 0.1, 0.55);
    if (fa > 0) {
      card(ctx, 460, 636, 1000, 120, {
        fill: C.surface2, stroke: 'rgba(205,214,244,0.28)', r: 18, alpha: fa,
      });
      text(ctx, 'one toolkit', 960, 710, {
        size: 48, weight: 500, color: C.fg, align: 'center', alpha: fa,
      });
      // arrows down from the cards
      for (const x of [430, 950, 1470]) {
        arrow(ctx, x, 540, x, 624, {
          color: C.muted, width: 2, progress: fa, head: 9, alpha: 0.45,
        });
      }
      // outputs
      card(ctx, 660, 800, 300, 90, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.2)', r: 14, alpha: fa,
      });
      card(ctx, 1160, 800, 300, 90, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.2)', r: 14, alpha: fa,
      });
      text(ctx, 'words', 810, 856, {
        size: 40, weight: 500, color: C.fg, align: 'center', alpha: fa,
      });
      text(ctx, 'pictures', 1310, 856, {
        size: 40, weight: 500, color: C.fg, align: 'center', alpha: fa,
      });
      arrow(ctx, 810, 768, 810, 790, { color: C.muted, width: 2, progress: fa, head: 8, alpha: 0.45 });
      arrow(ctx, 1310, 768, 1310, 790, { color: C.muted, width: 2, progress: fa, head: 8, alpha: 0.45 });
    }
  },
};

// ---------------------------------------------------------------- three warnings

const warnings = {
  id: 'warnings',
  title: 'The caveats',
  start: start(47),
  end: start(48),
  draw(ctx, t) {
    const rows = [
      { y: 220, icon: 'clock', color: C.yellow, title: 'speed & quality: unknown', at: q.speedq - 0.1 },
      { y: 420, icon: 'lock', color: C.red, title: 'license: limits what gets built', at: q.license - 0.1 },
      { y: 620, icon: 'alert', color: C.red, title: 'NVIDIA’s own warning', at: q.anatomy - 0.1 },
    ];
    rows.forEach((r, i) => {
      const ghost = 0.4 * (1 - p(t, r.at - 0.15, 0.4));
      if (ghost > 0) {
        card(ctx, 300, r.y, 1320, 150, {
          fill: null, stroke: 'rgba(205,214,244,0.24)', r: 18, dash: [9, 8], alpha: ghost,
        });
      }
      const a = p(t, r.at, 0.55);
      if (a <= 0) return;
      card(ctx, 300, r.y, 1320, 150, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 18, alpha: a,
        accent: r.color, accentW: 4,
      });
      icon(ctx, r.icon, 344, r.y + 46, 58, { color: r.color, alpha: a, width: 3.2 });
      text(ctx, r.title, 440, r.y + 76, {
        size: 44, weight: 500, color: C.fg, alpha: a,
      });
      if (i === 1) {
        text(ctx, 'non-commercial', 440, r.y + 118, {
          size: 36, weight: 400, family: F.body, color: C.muted, alpha: a,
        });
      }
      if (i === 2) {
        text(ctx, 'anatomy · object counts · text in images', 440, r.y + 118, {
          size: 36, weight: 400, family: F.body, color: C.muted, alpha: a,
        });
      }
    });
  },
};

// ---------------------------------------------------------------- questions return

const questions = {
  id: 'questions',
  title: 'Back to the questions',
  start: start(48),
  end: start(49),
  draw(ctx, t) {
    const cards = [
      { x: 200, q: 'Is the old way finished?' },
      { x: 720, q: 'Is the new way better?' },
      { x: 1240, q: 'Can it run at home?' },
    ];
    cards.forEach((c, i) => {
      const a = p(t, q.questions - 0.1 + i * 0.1, 0.5);
      if (a <= 0) return;
      card(ctx, c.x, 300, 480, 380, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 20, alpha: a,
        accent: C.yellow, accentW: 4,
      });
      const dim = i === 0 ? 1 - 0.45 * p(t, 558.0, 0.5) : 1;
      text(ctx, c.q, c.x + 240, 400, {
        size: 40, weight: 500, family: F.body, color: C.fg, align: 'center', alpha: a * dim,
      });
      if (i === 0) {
        const na = p(t, 558.0, 0.5);
        if (na > 0) {
          text(ctx, 'No.', c.x + 240, 520, {
            size: 64, weight: 500, color: C.fg, align: 'center', alpha: a * na,
          });
          text(ctx, 'diffusion isn’t finished', c.x + 240, 590, {
            size: 36, weight: 400, family: F.body, color: C.muted, align: 'center', alpha: a * na,
          });
        }
      }
      if (i === 1) {
        const ya = p(t, q.better - 0.1, 0.5);
        if (ya > 0) {
          text(ctx, 'Not proven outside', c.x + 240, 500, {
            size: 36, weight: 400, family: F.body, color: C.yellow, align: 'center', alpha: a * ya,
          });
          text(ctx, 'NVIDIA’s own tests', c.x + 240, 542, {
            size: 36, weight: 400, family: F.body, color: C.yellow, align: 'center', alpha: a * ya,
          });
        }
      }
      if (i === 2) {
        const ya = p(t, q.home - 0.1, 0.5);
        if (ya > 0) {
          text(ctx, 'Yes — with the memory,', c.x + 240, 500, {
            size: 36, weight: 400, family: F.body, color: C.green, align: 'center', alpha: a * ya,
          });
          text(ctx, 'for research only', c.x + 240, 542, {
            size: 36, weight: 400, family: F.body, color: C.green, align: 'center', alpha: a * ya,
          });
        }
      }
    });
  },
};

// ---------------------------------------------------------------- what would change

const change = {
  id: 'change',
  title: 'What could change it',
  start: start(49),
  end: start(50),
  draw(ctx, t) {
    const rows = [
      { y: 220, icon: 'flask', color: C.green, label: 'independent tests', at: q.tests - 0.1 },
      { y: 420, icon: 'target', color: C.lavender, label: 'official speed number', at: q.official - 0.1 },
      { y: 620, icon: 'lock', color: C.yellow, label: 'license opens up', at: q.opens - 0.1 },
    ];
    rows.forEach((r) => {
      const ghost = 0.7 * (1 - p(t, r.at, 0.45));
      if (ghost > 0) {
        card(ctx, 360, r.y, 1200, 130, {
          fill: null, stroke: 'rgba(205,214,244,0.4)', r: 16, dash: [9, 8], alpha: ghost,
        });
      }
      const a = p(t, r.at, 0.55);
      if (a <= 0) return;
      card(ctx, 360, r.y, 1200, 130, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 16, alpha: a,
        accent: r.color, accentW: 4,
      });
      icon(ctx, r.icon, 406, r.y + 38, 56, { color: r.color, alpha: a, width: 3.2 });
      text(ctx, r.label, 520, r.y + 76, {
        size: 44, weight: 500, color: C.fg, alpha: a,
      });
    });
  },
};

// ---------------------------------------------------------------- close

const close = {
  id: 'close',
  title: 'It just has company now',
  start: start(50),
  end: 585.39,
  hardCut: true,
  draw(ctx, t) {
    const la = p(t, 575.2, 0.55);
    if (la > 0) {
      drawPicture(ctx, CAT_A, 240, 200, 420, 420, {
        alpha: la, radius: 20, borderColor: 'rgba(139,220,235,0.45)',
      });
      text(ctx, 'diffusion', 240, 172, {
        size: 44, weight: 500, color: C.sky, alpha: la,
      });
    }
    const ra = p(t, q.company - 0.1, 0.55);
    if (ra > 0) {
      drawPicture(ctx, CAT_B, 1240, 200, 420, 420, {
        alpha: ra, radius: 20, borderColor: 'rgba(203,166,247,0.45)',
      });
      text(ctx, 'autoregressive', 1240, 172, {
        size: 44, weight: 500, color: C.mauve, alpha: ra,
      });
    }

    text(ctx, 'Diffusion isn’t finished.', 960, 704, {
      size: 56, weight: 500, color: C.fg, align: 'center', alpha: p(t, 575.55, 0.5),
    });
    text(ctx, 'It just has company now.', 960, 788, {
      size: 72, weight: 500, color: C.mauve, align: 'center', alpha: ra, ls: -2,
    });

    const ca = p(t, q.landed - 0.1, 0.5);
    text(ctx, 'arXiv 2611.31358 · NVIDIA Nemotron-Labs-Image', 220, 942, {
      size: 36, weight: 400, family: F.body, color: C.dim, alpha: ca,
    });

    const sa = p(t, q.subscribe - 0.1, 0.5);
    if (sa > 0) {
      card(ctx, 830, 846, 260, 70, {
        fill: C.mauve, stroke: null, r: 35, alpha: sa,
      });
      text(ctx, 'Subscribe', 960, 891, {
        size: 40, weight: 500, color: C.bg, align: 'center', alpha: sa,
      });
    }

  },
};

export default [race, no, blackbox, toolkit, warnings, questions, change, close];
