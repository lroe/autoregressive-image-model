import {
  W, H, C, F, text, card, pill, icon, p, pe, enter, away, line, arrow,
  bracket, leader, underline, count, rr, clamp, lerp, easeInOut, easeOutCubic,
  drawPicture, tileGrid, sourceTag, CAT_A, CAT_STEPS, NOISE,
  drawAstronautHorse,
} from '../kit.js';
import { at, start, end } from '../data/timeline.js';

const q = {
  before: at('before any of that', 4),
  made: at('how most ai images get made', 4),
  oldTV: at('picture an old tv', 5),
  static: at('just static', 5),
  artist: at('artist looking', 5),
  nudge: at('nudging it', 5),
  again: at('again', 5),
  diffusion: at("that's diffusion", 6),
  noise: at('random noise', 6),
  cleans: at('cleans it up', 6),
  oneStep: at('one step at a time', 6),
  detail: at('one detail', 7),
  squeezed: at('squeezed down', 7),
  back: at('back into pixels', 7),
  byDefault: at('by default', 8),
  fifty: at('fifty of those steps', 8),
  fullPass: at('full pass', 8),
  astronaut: at('astronaut', 8),
  fifteen: at('fifteen steps', 8),
  suit: at('suit and the horse', 8),
  aug: at('august of twenty twenty two', 9),
  download: at('download', 9),
  builtOn: at('everybody built on it', 9),
  keep: at('so keep this picture', 10),
  bigSteps: at('fifty big steps', 10),
  whole: at('whole image at once', 10),
  opposite: at('does the opposite', 11),
};

// A flat CRT. Geometry only; the screen image is passed in.
function drawTV(ctx, x, y, w, h, o = {}) {
  const { alpha = 1, screen = null, screenAlpha = 1, pixelated = true, ghost = false } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;

  // antennas
  const ant = p(o.t || 0, o.antennaAt ?? 0, 0.55);
  if (ant > 0) {
    ctx.save();
    ctx.globalAlpha *= ant;
    line(ctx, x + w * 0.42, y + 18, x + w * 0.25, y - 64, { color: 'rgba(205,214,244,0.55)', width: 2.2, rough: 0.4 });
    line(ctx, x + w * 0.58, y + 18, x + w * 0.75, y - 64, { color: 'rgba(205,214,244,0.55)', width: 2.2, rough: 0.4 });
    ctx.fillStyle = C.muted;
    ctx.beginPath(); ctx.arc(x + w * 0.25, y - 64, 4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + w * 0.75, y - 64, 4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // body
  card(ctx, x, y, w, h, {
    fill: C.surface, stroke: ghost ? 'rgba(205,214,244,0.30)' : 'rgba(205,214,244,0.18)',
    r: 26, lw: 1.8, dash: ghost ? [10, 10] : null,
  });

  // screen well
  const sx = x + 28;
  const sy = y + 24;
  const sw = w - 56;
  const sh = h - 92;
  card(ctx, sx, sy, sw, sh, {
    fill: C.well, stroke: 'rgba(205,214,244,0.12)', r: 14, lw: 1.4,
  });

  if (screen) {
    drawPicture(ctx, screen, sx + 6, sy + 6, sw - 12, sh - 12, {
      alpha: screenAlpha, radius: 10, border: false, pixelated, fit: 'cover',
    });
  } else {
    // a quiet standby light
    ctx.fillStyle = 'rgba(205,214,244,0.10)';
    ctx.beginPath();
    ctx.arc(sx + sw - 18, sy + 18, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // knobs
  ctx.fillStyle = C.surface2;
  ctx.beginPath(); ctx.arc(x + w - 40, y + h - 44, 7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + w - 64, y + h - 44, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = C.dim;
  ctx.beginPath(); ctx.arc(x + w - 40, y + h - 44, 2.4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + w - 64, y + h - 44, 2.4, 0, Math.PI * 2); ctx.fill();

  // stand
  ctx.fillStyle = C.surface2;
  ctx.fillRect(x + w * 0.4, y + h, w * 0.2, 16);
  ctx.fillRect(x + w * 0.3, y + h + 16, w * 0.4, 10);
  ctx.restore();
}

// A simple hand + brush at the screen edge.
function drawArtist(ctx, x, y, o = {}) {
  const { alpha = 1, nudge = 0 } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(nudge, 0);
  ctx.strokeStyle = C.fg;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // arm
  line(ctx, x + 258, y + 82, x + 146, y + 82, { color: C.muted, width: 3, rough: 0.2 });
  // fist
  rr(ctx, x + 74, y + 48, 76, 68, 17);
  ctx.stroke();
  // thumb
  ctx.beginPath();
  ctx.moveTo(x + 78, y + 62);
  ctx.quadraticCurveTo(x + 54, y + 56, x + 56, y + 88);
  ctx.stroke();
  // finger separations
  for (let i = 0; i < 3; i++) {
    line(ctx, x + 84, y + 70 + i * 13, x + 104, y + 70 + i * 13, {
      color: 'rgba(205,214,244,0.42)', width: 1.8, rough: 0,
    });
  }
  // brush handle
  line(ctx, x + 84, y + 82, x - 30, y + 82, { color: C.surface2, width: 10, rough: 0 });
  line(ctx, x + 84, y + 82, x - 30, y + 82, { color: C.fg, width: 2.2, rough: 0 });
  // ferrule
  ctx.fillStyle = C.surface2;
  ctx.fillRect(x - 34, y + 74, 12, 16);
  // bristles
  ctx.fillStyle = C.sky;
  ctx.beginPath();
  ctx.moveTo(x - 36, y + 82);
  ctx.lineTo(x - 76, y + 66);
  ctx.lineTo(x - 80, y + 84);
  ctx.lineTo(x - 74, y + 100);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// ---------------------------------------------------------------- old TV / diffusion

const tvScene = {
  id: 'diffusion-tv',
  title: 'The old way: clean up the whole image',
  start: start(4),
  end: start(7),
  draw(ctx, t, u) {
    const tvA = p(t, 0.1, 0.5);
    const solid = p(t, q.oldTV - 0.1, 0.55);
    const tx = 560;
    const ty = 170;
    const tw = 800;
    const th = 620;

    // The TV is the anchor from the first frame. It starts as an outline.
    if (solid < 1) {
      drawTV(ctx, tx, ty, tw, th, {
        alpha: 0.4 * tvA * (1 - solid), ghost: true, t,
        antennaAt: 37.6,
      });
    }
    if (solid > 0) {
      drawTV(ctx, tx, ty, tw, th, {
        alpha: tvA * solid, t,
        antennaAt: 37.6,
      });
    }

    // Stage progression inside the screen. The screen is a separate draw
    // on top so the noise / blocky cats crossfade in place.
    if (t > q.static - 0.1) {
      const sx = tx + 34;
      const sy = ty + 30;
      const sw = tw - 68;
      const sh = th - 104;
      const stages = [
        { at: q.static - 0.1, img: NOISE },
        { at: q.nudge + 0.05, img: CAT_STEPS[0] },
        { at: 50.2, img: CAT_STEPS[1] },
        { at: 51.9, img: CAT_STEPS[2] },
        { at: 56.5, img: CAT_A },
      ];
      let idx = 0;
      for (let i = 0; i < stages.length; i++) if (t >= stages[i].at) idx = i;
      const cur = stages[idx];
      const prev = stages[Math.max(0, idx - 1)];
      const blend = idx === 0 ? 1 : p(t, cur.at, 0.22);
      if (prev !== cur && blend < 1) {
        drawPicture(ctx, prev.img, sx + 6, sy + 6, sw - 12, sh - 12, {
          alpha: 1 - blend, radius: 10, border: false, pixelated: true, fit: 'contain',
        });
      }
      drawPicture(ctx, cur.img, sx + 6, sy + 6, sw - 12, sh - 12, {
        alpha: blend, radius: 10, border: false, pixelated: true, fit: 'contain',
      });
    }

    // The artist nudges the static, then leaves.
    if (t > q.artist - 0.15 && t < q.diffusion + 0.2) {
      const a = p(t, q.artist - 0.15, 0.5) * (1 - p(t, q.diffusion, 0.35));
      const cues = [q.nudge, 50.2, 51.9, 56.5];
      let nud = 0;
      for (const c of cues) {
        const dt = t - c;
        if (dt > 0 && dt < 0.8) nud += Math.sin(dt * 12) * 12 * Math.exp(-dt * 4);
      }
      drawArtist(ctx, 1390, 430, { alpha: a, nudge: nud });
      text(ctx, 'artist', 1450, 566, {
        size: 40, weight: 400, family: F.body, color: C.muted, alpha: a,
      });
    }

    // Name the method only when the narration names it.
    const da = p(t, q.diffusion - 0.1, 0.55);
    if (da > 0) {
      text(ctx, 'diffusion', 960, 892, {
        size: 48, weight: 500, color: C.sky, align: 'center', alpha: da,
      });
      underline(ctx, 960 - 118, 912, 236, {
        color: C.sky, width: 3, progress: p(t, q.diffusion + 0.25, 0.55), alpha: 0.7 * da,
      });
    }

    // A small step strip under the TV makes "one step at a time" visible.
    const stripA = p(t, q.cleans - 0.2, 0.5);
    if (stripA > 0) {
      const n = 5;
      const segW = 110;
      const gap = 12;
      const total = n * segW + (n - 1) * gap;
      const sx = 960 - total / 2;
      const sy = 966;
      for (let i = 0; i < n; i++) {
        const on = t > q.cleans + i * 0.16;
        rr(ctx, sx + i * (segW + gap), sy, segW, 8, 4);
        ctx.fillStyle = on ? C.sky : 'rgba(205,214,244,0.14)';
        ctx.globalAlpha = stripA * (on ? 0.9 : 0.6);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
  },
};

// ---------------------------------------------------------------- compressed latent

const compressed = {
  id: 'compressed-latent',
  title: 'The squeezed-down workspace',
  start: start(7),
  end: start(8),
  draw(ctx, t) {
    const fullX = lerp(500, 210, easeInOut(p(t, 62.1, 1.0)));
    const fullY = lerp(215, 250, easeInOut(p(t, 62.1, 1.0)));
    const fullS = lerp(480, 320, easeInOut(p(t, 62.1, 1.0)));
    const compX = 800;
    const compY = 330;
    const compS = 200;
    const outX = 1290;
    const outY = 250;
    const outS = 320;

    const fullA = 0.34 + 0.66 * (1 - p(t, 60.9, 0.5));
    const zoom = 1 + 0.04 * p(t, 59.2, 1.8);
    const fS = fullS * zoom;
    const fX = fullX - (fS - fullS) / 2;
    const fY = fullY - (fS - fullS) / 2;
    drawPicture(ctx, CAT_A, fX, fY, fS, fS, {
      alpha: fullA, radius: 18, borderColor: 'rgba(205,214,244,0.18)',
    });
    const fullLabel = p(t, 62.35, 0.5);
    text(ctx, 'full-size picture', fullX + fullS / 2, fullY + fullS + 58, {
      size: 40, weight: 500, family: F.body, color: C.muted, align: 'center', alpha: fullLabel,
    });

    // The detail pin: the eye is the detail that matters. A small 2x
    // inset carries the first beat instead of leaving the frame static.
    const pinA = p(t, 59.4, 0.4) * (1 - p(t, 61.0, 0.4));
    if (pinA > 0) {
      const ex = fX + fS * 0.38;
      const ey = fY + fS * 0.49;
      ctx.save();
      ctx.globalAlpha *= pinA;
      ctx.strokeStyle = C.yellow;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(ex, ey, 22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // A small camera push-in carries the first beat. The pin gets one
      // attached label so the eye has a reason to go there.
      const da = p(t, 59.45, 0.5) * (1 - p(t, 61.0, 0.4));
      if (da > 0) {
        leader(ctx, ex + 24, ey + 2, fX + fS + 46, ey - 2, {
          color: 'rgba(249,226,175,0.45)', width: 1.4, alpha: da * 0.8, dot: 3,
          progress: p(t, 59.55, 0.55),
        });
        text(ctx, 'one detail', fX + fS + 68, ey + 10, {
          size: 36, weight: 400, family: F.body, color: C.muted, alpha: da,
        });
      }
    }

    // Arrow from the full picture to the compressed workspace.
    arrow(ctx, fullX + fullS + 38, 410, compX - 38, 430, {
      color: C.muted, width: 2.4, progress: p(t, 63.5, 0.6), head: 12, alpha: 0.7,
    });

    // Empty compressed slot appears before its cue, then fills.
    const ghostC = p(t, 62.35, 0.4) * (1 - p(t, q.squeezed - 0.2, 0.3));
    if (ghostC > 0) {
      card(ctx, compX, compY, compS, compS, {
        fill: null, stroke: 'rgba(139,220,235,0.45)', r: 12, dash: [8, 8], alpha: ghostC * 0.7,
      });
    }

    // Compressed square appears on "squeezed down".
    const cq = p(t, q.squeezed - 0.15, 0.7);
    if (cq > 0) {
      const s = lerp(0.55, 1, easeOutCubic(cq));
      const w = compS * s;
      const h = compS * s;
      drawPicture(ctx, CAT_STEPS[1], compX + (compS - w) / 2, compY + (compS - h) / 2, w, h, {
        alpha: cq, radius: 12, borderColor: 'rgba(139,220,235,0.4)', pixelated: true,
      });
      // cleanup is happening here: a quiet three-dot pulse
      const pulse = 0.45 + 0.35 * Math.sin(t * 3.2);
      ctx.save();
      ctx.globalAlpha = cq * pulse;
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = C.sky;
        ctx.beginPath();
        ctx.arc(compX + compS / 2 - 20 + i * 20, compY + compS + 34, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      text(ctx, 'compressed version', compX + compS / 2, 628, {
        size: 40, weight: 500, family: F.body, color: C.sky, align: 'center', alpha: cq,
      });
    }

    // Back to pixels only at the very end.
    const oq = p(t, 67.45, 0.7);
    if (oq > 0) {
      const s = lerp(0.9, 1, easeOutCubic(oq));
      drawPicture(ctx, CAT_A, outX + (outS * (1 - s)) / 2, outY + (outS * (1 - s)) / 2, outS * s, outS * s, {
        alpha: oq, radius: 18, borderColor: 'rgba(205,214,244,0.22)',
      });
      arrow(ctx, compX + compS + 30, 430, outX - 30, 410, {
        color: C.muted, width: 2.4, progress: p(t, 67.4, 0.6), head: 12, alpha: 0.7 * oq,
      });
      text(ctx, 'back to pixels', outX + outS / 2, outY + outS + 58, {
        size: 40, weight: 500, family: F.body, color: C.fg, align: 'center', alpha: oq,
      });
    }
  },
};

// The real Hugging Face example images (credited on screen). The scene
// falls back to the vector astronaut only if the files are unavailable.
const HF_50 = new Image();
HF_50.src = '/preview/public/images/astronaut-50.png';
const HF_15 = new Image();
HF_15.src = '/preview/public/images/astronaut-15.png';
const hfReady = (img) => img.complete && img.naturalWidth > 0;

// Fifty small whole-image frames.
function fiftyGrid(ctx, x, y, o = {}) {
  const { alpha = 1, fill = 1, cellW = 70, cellH = 48, gap = 9, cols = 10, rows = 5 } = o;
  for (let i = 0; i < cols * rows; i++) {
    const cx = x + (i % cols) * (cellW + gap);
    const cy = y + Math.floor(i / cols) * (cellH + gap);
    const q = clamp(fill * 1.7 - i * 0.012);
    card(ctx, cx, cy, cellW, cellH, {
      fill: C.well, stroke: 'rgba(205,214,244,0.18)', r: 6, alpha: alpha * (q > 0 ? 0.7 + 0.3 * q : 0.55),
      dash: q <= 0 ? [5, 5] : null,
    });
    if (q > 0) {
      drawPicture(ctx, CAT_A, cx + 2, cy + 2, cellW - 4, cellH - 4, {
        alpha: alpha * q, radius: 4, border: false, fit: 'cover',
      });
    }
  }
}

// ---------------------------------------------------------------- fifty steps + astronaut

const fiftySteps = {
  id: 'fifty-steps',
  title: 'Fifty full passes',
  start: start(8),
  end: start(9),
  draw(ctx, t) {
    const gridX = 180;
    const gridY = 250;
    fiftyGrid(ctx, gridX, gridY, { alpha: 0.9, fill: p(t, 72.3, 0.9) });

    // Hero count.
    const n = Math.round(50 * p(t, q.fifty - 0.05, 0.85));
    const ca = p(t, q.fifty - 0.15, 0.5);
    count(ctx, n, {
      x: 250, y: 812, size: 180, weight: 500, color: C.sky, alpha: ca, ls: -8,
    });
    text(ctx, 'steps', 262, 874, {
      size: 48, weight: 400, family: F.body, color: C.muted, alpha: p(t, q.fifty + 0.5, 0.5),
    });
    text(ctx, 'each one a full pass', 252, 944, {
      size: 36, weight: 400, family: F.body, color: C.dim, alpha: p(t, q.fullPass - 0.1, 0.5),
    });

    // Astronaut comparison. The empty slot is visible from t=0.
    const ghostA = 0.45 * (1 - p(t, q.astronaut - 0.25, 0.4));
    if (ghostA > 0) {
      card(ctx, 1090, 226, 640, 450, {
        fill: null, stroke: 'rgba(205,214,244,0.30)', r: 20, dash: [9, 9], alpha: ghostA,
      });
    }
    const cardA = p(t, q.astronaut - 0.2, 0.55);
    if (cardA > 0) {
      card(ctx, 1090, 226, 640, 450, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 20, alpha: cardA,
      });
      if (hfReady(HF_50)) {
        drawPicture(ctx, HF_50, 1120, 262, 250, 250, {
          alpha: cardA, radius: 10, borderColor: 'rgba(205,214,244,0.28)', fit: 'cover',
        });
      } else {
        drawAstronautHorse(ctx, 1120, 262, 250, 250, { alpha: cardA, broken: false });
      }
      text(ctx, '50 steps', 1245, 546, {
        size: 40, weight: 500, family: F.body, color: C.muted, align: 'center', alpha: cardA,
      });

      const aq = p(t, q.fifteen - 0.1, 0.5);
      if (aq > 0) {
        if (hfReady(HF_15)) {
          drawPicture(ctx, HF_15, 1400, 262, 250, 250, {
            alpha: cardA * aq, radius: 10, borderColor: 'rgba(243,139,168,0.5)', fit: 'cover',
          });
        } else {
          drawAstronautHorse(ctx, 1400, 262, 250, 250, { alpha: cardA * aq, broken: true });
        }
        text(ctx, '15 steps', 1525, 546, {
          size: 40, weight: 500, family: F.body, color: C.red, align: 'center', alpha: cardA * aq,
        });
      }

      sourceTag(ctx, 'Hugging Face · Diffusers blog', 1120, 626, {
        size: 36, alpha: cardA * 0.9,
      });
    }

    // Highlight the two things that look off.
    const ringA = p(t, q.suit - 0.2, 0.55);
    if (ringA > 0) {
      ctx.save();
      ctx.globalAlpha *= ringA;
      ctx.strokeStyle = C.red;
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.arc(1508, 340, 60, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(1594, 412, 48, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }
  },
};

// ---------------------------------------------------------------- August 2022 + fifty big frames

const release = {
  id: 'stable-release',
  title: 'Free to download',
  start: start(9),
  end: start(11),
  draw(ctx, t) {
    const dateA = p(t, q.aug - 0.15, 0.55);
    const keepA = 1 - p(t, 89.48, 0.32);

    if (dateA > 0 && keepA > 0) {
      ctx.save();
      ctx.globalAlpha = keepA;
      card(ctx, 560, 232, 800, 440, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', r: 22, alpha: dateA,
        accent: C.sky, accentW: 4,
      });
      text(ctx, 'Aug 2022', 620, 370, {
        size: 76, weight: 500, color: C.fg, alpha: dateA, ls: -1,
      });
      text(ctx, 'free to download', 620, 446, {
        size: 44, weight: 400, family: F.body, color: C.muted, alpha: dateA,
      });
      const dl = p(t, q.download - 0.1, 0.6);
      icon(ctx, 'download', 1210, 306, 92, { color: C.sky, alpha: dateA * dl, width: 3.2 });
      const ba = p(t, q.builtOn - 0.1, 0.5);
      if (ba > 0) {
        text(ctx, 'everyone built on it', 620, 568, {
          size: 40, weight: 500, family: F.body, color: C.fg, alpha: dateA * ba,
        });
        underline(ctx, 620, 590, 390, {
          color: C.sky, width: 3, alpha: 0.7 * dateA * ba, progress: p(t, q.builtOn + 0.2, 0.5),
        });
      }
      ctx.restore();
    }

    // Fifty whole-image passes, drawn as a deck.
    const deckA = p(t, 89.78, 0.6);
    if (deckA > 0) {
      const baseX = 740;
      const baseY = 382;
      const fw = 420;
      const fh = 280;
      for (let i = 4; i >= 0; i--) {
        const a = deckA * (i === 0 ? 1 : 0.25 + (4 - i) * 0.10);
        const fx = baseX - i * 12;
        const fy = baseY - i * 12;
        card(ctx, fx, fy, fw, fh, {
          fill: C.well,
          stroke: i === 0 ? 'rgba(205,214,244,0.3)' : 'rgba(205,214,244,0.14)',
          r: 16, alpha: a,
        });
        drawPicture(ctx, CAT_A, fx + 4, fy + 4, fw - 8, fh - 8, {
          alpha: a, radius: 12, border: false, fit: 'contain',
        });
      }
      const ca = p(t, 90.7, 0.5);
      const n = Math.round(50 * p(t, 90.7, 1.1));
      if (ca > 0) {
        count(ctx, n, {
          x: 356, y: 570, size: 170, weight: 500, color: C.sky, alpha: ca, ls: -7,
        });
      }
      text(ctx, 'big steps', 368, 630, {
        size: 44, weight: 400, family: F.body, color: C.muted, alpha: ca * p(t, q.bigSteps + 0.4, 0.5),
      });
      const wA = p(t, q.whole - 0.15, 0.55);
      if (wA > 0) {
        bracket(ctx, 680, 1160, 708, { color: C.sky, width: 2.2, alpha: 0.8 * wA, progress: wA });
        text(ctx, 'whole image, every time', 920, 764, {
          size: 40, weight: 500, family: F.body, color: C.fg, align: 'center', alpha: wA,
        });
      }
    }
  },
};

export default [tvScene, compressed, fiftySteps, release];
