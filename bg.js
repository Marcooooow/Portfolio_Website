// Tin sprinkles gather into a hand-drawn lily after a minute of inactivity, then form a gentle check-in at ten minutes.
// A slow holographic band moves through the tin, while short round-capped dashes keep the foil-like texture.
(() => {
  const html = document.documentElement;
  const canvas = document.getElementById("bg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: true });
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = matchMedia("(pointer: coarse)").matches;
  const frameMs = () => coarse || html.dataset.perf === "lite" ? 1000 / 30 : 0;
  const light = () => html.dataset.theme === "light";
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const IDLE_MS = 60_000;       // form the lily after one quiet minute
  const ASK_MS = 600_000;       // change it to the check-in after ten quiet minutes
  const MOVE_MS = 1400;
  const AT_POINTER = true;      // true: the lily blooms where the cursor stopped. false: it always blooms in the hero.
  const MAX_LILY = 1000;         // most sprinkles that join the lily
  const MESS = 1;               // 0 = tidy, 1 = hand-drawn, 2 = windswept. Scales every imperfection in the lily.

  // Seeded, so a resize or a toolbar change never reshuffles the field.
  const rng = seed => () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  // The rainbow band has the same geometry as the CSS foil: it runs along a 112deg axis, repeats every 1200px,
  // and the first 440px of each repeat are colour (pink to lavender). Everything else is tin.
  const DX = Math.sin(112 * Math.PI / 180), DY = -Math.cos(112 * Math.PI / 180);
  const PERIOD = 1200, BAND = 440;

  /* ------------------------------------------------------------------
     The lily. Coordinates are traced from the reference drawing (1200 x 1200, throat at 585,650).
     Each of the six tepals is a curved midrib (a quadratic curve from the throat to the tip) with its own left and right
     half-width and a hooked tip. Targets are sampled along the outline, along fine veins and as speckles,
     then nudged by hand-made imperfections. They end up in unit space (the longest tepal is about 1 long).
     ------------------------------------------------------------------ */
  function buildLily(count) {
    const rnd = rng(7731), U = 560, OX = 585, OY = 650;
    const bez = (B, C, T, t) => { const u = 1 - t; return [u * u * B[0] + 2 * u * t * C[0] + t * t * T[0], u * u * B[1] + 2 * u * t * C[1] + t * t * T[1]]; };
    const dbz = (B, C, T, t) => [2 * (1 - t) * (C[0] - B[0]) + 2 * t * (T[0] - C[0]), 2 * (1 - t) * (C[1] - B[1]) + 2 * t * (T[1] - C[1])];
    // B base, C bend, T tip; wl / wr half-widths; hook = how far the tip curls sideways.
    const petals = [
      { B: [570, 625], C: [525, 365], T: [505, 105], wl: 112, wr: 106, hook: -9, ripple: 5.2 },  // upright
      { B: [605, 610], C: [780, 355], T: [1000, 205], wl: 98, wr: 104, hook: 18, ripple: 4.8 },  // upper right
      { B: [625, 625], C: [890, 535], T: [1120, 590], wl: 96, wr: 100, hook: -24, ripple: 5.5 }, // right, softly curled
      { B: [615, 660], C: [865, 760], T: [960, 1010], wl: 102, wr: 96, hook: 5, ripple: 4.8 },   // lower right
      { B: [570, 680], C: [475, 905], T: [410, 1080], wl: 102, wr: 98, hook: -4, ripple: 5.1 },  // downward
      { B: [550, 650], C: [275, 650], T: [78, 480], wl: 92, wr: 100, hook: 28, ripple: 5.4 }     // left, curling out
    ];
    const out = [];
    // Imperfection: a soft random nudge, with now and then a stray that wanders further.
    const nudge = s => (rnd() + rnd() + rnd() - 1.5) * s * MESS * (rnd() < .09 ? 3 : 1);
    const tilt = s => (rnd() - .5) * s * MESS * (rnd() < .12 ? 2.6 : 1);
    const push = (x, y, ang, o) => out.push({
      x: x + nudge(o.edge ? 3.5 : 6), y: y + nudge(o.edge ? 3.5 : 6), ang: ang + tilt(o.edge ? .3 : .45), band: o.band, hi: o.hi,
      len: o.len * (1 + (rnd() - .5) * .5 * MESS), st: !!o.st, spot: !!o.spot, pk: o.pk
    });

    const sample = (P, t, f) => {
      const m = bez(P.B, P.C, P.T, t), d = dbz(P.B, P.C, P.T, t), dl = Math.hypot(d[0], d[1]) || 1;
      const nx = -d[1] / dl, ny = d[0] / dl;
      const hk = P.hook * Math.pow(Math.max(0, (t - .78) / .22), 2);
      const w = (f < 0 ? P.wl : P.wr) * Math.pow(Math.sin(Math.PI * Math.pow(t, .62)), .7);
      // The edge breathes in small, uneven scallops, like a real petal instead of a perfect vector curve.
      const phase = P.phase || 0;
      const scallop = P.ripple * (Math.sin(t * 25 + phase) + .34 * Math.sin(t * 43 - phase * 1.7)) * Math.pow(Math.sin(Math.PI * t), .55) * MESS;
      const edge = Math.abs(f) > .82 ? Math.sign(f) * scallop : 0;
      return [m[0] + nx * (f * w + hk + edge), m[1] + ny * (f * w + hk + edge)];
    };
    const along = (P, t, f) => {                       // direction of the dash: along the vein
      const t0 = Math.min(t, .95), a = sample(P, t0, f), b = sample(P, t0 + .04, f);
      return Math.atan2(b[1] - a[1], b[0] - a[0]);
    };

    const nSt = Math.round(count * .11), nStem = Math.round(count * .05), nPet = count - nSt - nStem;
    const areas = petals.map(P => Math.hypot(P.T[0] - P.B[0], P.T[1] - P.B[1]) * (P.wl + P.wr));
    const sumA = areas.reduce((a, b) => a + b, 0);
    petals.forEach((P, k) => {
      const N = Math.round(nPet * areas[k] / sumA);
      P.phase = k * 1.73 + .4;
      const nOut = Math.round(N * .48), nSpot = Math.round(N * .06), nVein = N - nOut - nSpot;
      for (let i = 0; i < nOut; i++) {                  // the outline, both edges, base to tip
        const t = clamp(((i >> 1) + .15 + rnd() * .7) / (nOut / 2), .04, .99), f = (i % 2 ? 1 : -1) * .98;
        const [x, y] = sample(P, t, f);
        push(x, y, along(P, t, f), { band: (t * .6 + k * .13) % 1, hi: 1, len: .85, pk: k, edge: true });
      }
      const lines = 7, per = Math.max(1, nVein / lines);
      for (let i = 0; i < nVein; i++) {                  // seven fine veins taper toward the throat
        const j = i % lines, f = -.72 + .24 * j;
        const t = clamp((Math.floor(i / lines) + .1 + rnd() * .8) / per, .05, .97);
        const [x, y] = sample(P, t, f);
        push(x, y, along(P, t, f), { band: (t * .6 + k * .13) % 1, hi: .5 + .3 * rnd(), len: .95, pk: k });
      }
      for (let i = 0; i < nSpot; i++) {                  // the freckles near the throat
        const t = .12 + rnd() * .5, f = (rnd() * 2 - 1) * .8, [x, y] = sample(P, t, f);
        push(x, y, along(P, t, f) + (rnd() - .5) * 1.2, { band: (t * .6 + k * .13) % 1, hi: 1, len: .3, spot: true, pk: k });
      }
    });

    // Stamens fan up out of the throat: a thin filament, and a short fat anther at the end.
    const O2 = [588, 640];
    const tips = [[510, 380], [585, 355], [638, 368], [462, 410], [548, 428], [610, 412], [645, 458], [450, 485], [555, 385]];
    const m = Math.max(4, Math.floor(nSt / tips.length));
    tips.forEach((T, j) => {
      const C = [O2[0] + (T[0] - O2[0]) * .35 + (j % 2 ? 22 : -22), O2[1] + (T[1] - O2[1]) * .6];
      for (let i = 0; i < m; i++) {
        const anther = i >= m - 3, a = i - (m - 3);
        const t = anther ? .93 + .03 * a : (i + .5 + rnd() * .4) / (m - 3) * .86;
        const p = bez(O2, C, T, t), p2 = bez(O2, C, T, Math.min(1, t + .04)), side = anther ? (a - 1) * 7 : 0;
        const ang = Math.atan2(p2[1] - p[1], p2[0] - p[0]);
        push(p[0] + Math.cos(ang + 1.57) * side, p[1] + Math.sin(ang + 1.57) * side, ang,
          { band: .2 + .05 * rnd(), hi: anther ? 1 : .6, len: anther ? 1.8 : .6, st: true, pk: 7 });
      }
    });

    // The stem.
    const SB = [582, 690], SC = [556, 880], ST = [615, 1034];
    for (let i = 0; i < nStem; i++) {
      const t = (i + rnd()) / nStem, p = bez(SB, SC, ST, t), d = dbz(SB, SC, ST, t), dl = Math.hypot(d[0], d[1]);
      const f = (rnd() * 2 - 1) * .85 * 22 * (1 - .3 * t);
      push(p[0] - d[1] / dl * f, p[1] + d[0] / dl * f, Math.atan2(d[1], d[0]), { band: .4 + t * .1, hi: .5, len: .9, pk: 6 });
    }

    // Normalise, then centre the drawing on its own bounding box.
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    out.forEach(q => { q.x = (q.x - OX) / U; q.y = (q.y - OY) / U; x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); });
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    out.forEach(q => { q.x -= cx; q.y -= cy; });
    // Each tepal, the stamens and the stem pivot about their own base.
    const piv = petals.map(P => [(P.B[0] - OX) / U - cx, (P.B[1] - OY) / U - cy]);
    piv[6] = [(SB[0] - OX) / U - cx, (SB[1] - OY) / U - cy];
    piv[7] = [(O2[0] - OX) / U - cx, (O2[1] - OY) / U - cy];
    out.forEach(q => { q.px = piv[q.pk][0]; q.py = piv[q.pk][1]; });
    // Keep the order top-to-bottom so the swarm contracts into the shape without crossing itself.
    out.sort((p, q) => (Math.round(p.y * 14) - Math.round(q.y * 14)) || p.x - q.x);
    return out;
  }
  function buildMessage(count) {
    const type = document.createElement("canvas");
    type.width = Math.max(1, Math.round(W)); type.height = Math.max(1, Math.round(H));
    const paint = type.getContext("2d", { willReadFrequently: true });
    const title = clamp(Math.min(W * .115, H * .085), 34, 82);
    const sub = clamp(Math.min(W * .045, H * .04), 15, 25);
    paint.textAlign = "center"; paint.textBaseline = "middle"; paint.lineCap = "round";
    paint.strokeStyle = "#fff"; paint.fillStyle = "#fff"; paint.lineJoin = "round"; paint.lineWidth = Math.max(2, title * .035);
    paint.font = `italic 700 ${title}px Georgia, serif`;
    paint.fillText("hello??", W / 2, H / 2 - title * .35);
    paint.strokeText("hello??", W / 2, H / 2 - title * .35);
    paint.lineWidth = Math.max(1.5, sub * .055);
    paint.font = `italic 600 ${sub}px Georgia, serif`;
    paint.fillText("Are you still there?", W / 2, H / 2 + title * .55);
    paint.strokeText("Are you still there?", W / 2, H / 2 + title * .55);
    const pixels = paint.getImageData(0, 0, type.width, type.height).data, candidates = [];
    const step = 2;
    for (let y = 0; y < type.height; y += step) for (let x = 0; x < type.width; x += step) {
      if (pixels[(y * type.width + x) * 4 + 3] > 40) candidates.push([x, y]);
    }
    const rnd = rng(90117), result = [];
    for (let i = 0; i < count; i++) {
      const [x, y] = candidates[Math.min(candidates.length - 1, Math.floor((i + .5) * candidates.length / count))] || [W / 2, H / 2];
      result.push({ x: x - W / 2, y: y - H / 2, ang: (rnd() - .5) * .24, band: rnd(), hi: .6 + rnd() * .3, len: .8 + rnd() * .3 });
    }
    return result;
  }
  const SWAY = [.05, .05, .045, .05, .05, .045, .014, .035];   // petal, stem and stamen sway
  const swC = new Float32Array(9), swS = new Float32Array(9);

  let W = 0, H = 0, R = 260, S = 220, parts = [], messageMix = 0, staticTimer = 0;
  const ptr = { x: 0, y: 0 };            // where the mouse or finger is
  const focus = { x: 0, y: 0 };          // eased toward it, so the swarm trails behind
  let mouseIn = false, touchHold = 0;    // touchHold: time until which a finger counts as "still here"
  let lastMove = -1e9, lastActivity = performance.now(), bloom = 0, burst = null; // time since any user activity
  let last = 0, rafId = 0, resizeTimer = 0;
  const SPX = Math.cos(.6), SPY = Math.sin(.6);   // direction the specular band travels across the lily

  function build() {
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    const scale = Math.min(devicePixelRatio || 1, coarse ? 1.25 : 2);
    canvas.width = Math.round(W * scale);
    canvas.height = Math.round(H * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.lineCap = "round";
    R = clamp(W * .2, 150, 310);
    S = clamp(Math.min(W * (W < 700 ? .36 : .24), H * .4), 130, 330);
    const n = Math.round(coarse ? clamp(W * H / 4000, 150, 240) : clamp(W * H / 1400, 320, 1100));
    const rnd = rng(20260);
    const cols = Math.ceil(Math.sqrt(n * W / H)), rows = Math.ceil(n / cols);
    parts = [];
    for (let i = 0; i < n; i++) {
      const u = ((i % cols) + rnd()) / cols, v = (Math.floor(i / cols) + rnd()) / rows;
      parts.push({
        u, v, x: u * W, y: v * H, vx: 0, vy: 0,
        ph: rnd() * Math.PI * 2, tone: rnd(),
        base: rnd() * Math.PI, ox: 1, oy: 0,
        ring: .1 + .82 * Math.pow(rnd(), 1.25), spin: rnd() < .5 ? -1 : 1,
        kj: .7 + .6 * rnd(),                              // how eagerly this one settles into the lily
        sx: (rnd() - .5) * 3 * MESS, sy: (rnd() - .5) * 3 * MESS,
        tg: null, mt: null
      });
    }
    // Hand the lily's targets to sprinkles spread evenly through the field (the rest keep drifting).
    const targets = buildLily(Math.min(n, MAX_LILY));
    targets.forEach((tg, j) => { parts[Math.floor((j + .5) * n / targets.length)].tg = tg; });
    const message = buildMessage(n);
    message.forEach((mt, j) => { parts[j].mt = mt; });
    focus.x = ptr.x = W * .72; focus.y = ptr.y = H * .45;
  }

  function idleTarget(t) {
    const narrow = W < 700;
    return {
      x: W * (narrow ? .64 : .73) + Math.sin(t / 5400) * W * (narrow ? .08 : .05),
      y: H * (narrow ? .58 : .46) + Math.cos(t / 7300) * H * .05 + Math.sin(t / 3100) * H * .015
    };
  }

  function render(t, simulate, dt) {
    const dark = !light();
    const narrow = W < 700;
    const idleFor = Math.max(0, t - lastActivity);
    const moving = mouseIn && t - lastMove < MOVE_MS;
    const live = moving || t < touchHold;
    const atPtr = simulate && AT_POINTER && mouseIn && idleFor < IDLE_MS;
    const goal = live || atPtr ? ptr : idleTarget(t);
    const lilyOn = idleFor >= IDLE_MS;
    if (simulate) {
      bloom += ((lilyOn ? 1 : 0) - bloom) * (1 - Math.pow(1 - .015, dt));
      messageMix += ((idleFor >= ASK_MS ? 1 : 0) - messageMix) * (1 - Math.pow(1 - .009, dt));
    } else { bloom = lilyOn ? 1 : 0; messageMix = idleFor >= ASK_MS ? 1 : 0; }
    const be = bloom * bloom * (3 - 2 * bloom);
    const ease = simulate ? 1 - Math.pow(1 - .085, dt) : 1;
    focus.x += (goal.x - focus.x) * ease;
    focus.y += (goal.y - focus.y) * ease;
    const fx = focus.x, fy = focus.y;
    const pull = R * 1.7, glowR = R * 1.25;
    const damp = Math.pow(.9 - .06 * be, dt);
    const calm = narrow ? .72 : 1;          // keep text readable on small screens

    // Lily pose: it unfurls as it forms, breathes, and sways a little. Every part rocks on its own clock.
    const rot = Math.sin(t / 7000) * .03 * MESS, cr = Math.cos(rot), sr = Math.sin(rot);
    const sc = S * (.5 + .5 * be) * (1 + .012 * Math.sin(t / 1700));
    const lenK = clamp(S / 260, .8, 1.25);
    for (let k = 0; k < 8; k++) { const a = SWAY[k] * MESS * Math.sin(t / (3300 + k * 610) + k * 1.9); swC[k] = Math.cos(a); swS[k] = Math.sin(a); }
    const sweep = ((t / 9000) % 4) * 1.8 - 2.2;           // broad, slow liquid sheen across the tin
    const ph = window.foil ? window.foil.phase : t / 1000 * 8;   // the same colour clock as the CSS foil
    const shift = ph * 4;                                 // slow the colour flow so it drifts like liquid

    ctx.clearRect(0, 0, W, H);
    for (const p of parts) {
      const tg = bloom > .001 ? p.tg : null;
      let hx = p.u * W + Math.sin(t / (5200 + p.ph * 600) + p.ph * 7) * 10;
      let hy = p.v * H + Math.cos(t / (6100 + p.ph * 500) + p.ph * 5) * 10;
      let sa = 0;     // the extra tilt this dash gets from its tepal swaying
      if (tg) {
        const c = swC[tg.pk], s = swS[tg.pk], dx0 = tg.x - tg.px, dy0 = tg.y - tg.py;
        const ux0 = tg.px + dx0 * c - dy0 * s, uy0 = tg.py + dx0 * s + dy0 * c;
        sa = Math.atan2(s, c);
        const lx = ux0 * cr - uy0 * sr, ly = ux0 * sr + uy0 * cr;
        hx += (fx + lx * sc + p.sx + Math.sin(t / 900 + p.ph * 5) * 1.1 - hx) * be;
        hy += (fy + ly * sc + p.sy + Math.cos(t / 1100 + p.ph * 3) * 1.1 - hy) * be;
      }
      if (messageMix > .001 && p.mt) {
        const mx = W / 2 + p.mt.x, my = H / 2 + p.mt.y;
        hx += (mx - hx) * messageMix;
        hy += (my - hy) * messageMix;
      }
      const dx = fx - p.x, dy = fy - p.y, d = Math.hypot(dx, dy) || .001;
      const nx = dx / d, ny = dy / d;

      if (simulate) {
        let wa = live || atPtr ? 1 - d / pull : 0; wa = wa > 0 ? wa * wa * (3 - 2 * wa) : 0;
        wa *= 1 - be;
        const k = .0016 * (1 - .8 * wa) + (tg ? .028 * be * p.kj : 0);
        let ax = (hx - p.x) * k, ay = (hy - p.y) * k;
        if (wa > 0) {
          const err = d - p.ring * R * .9;                 // each dash settles on its own ring around the pointer
          ax += nx * err * .0045 * wa - ny * p.spin * .05 * wa;
          ay += ny * err * .0045 * wa + nx * p.spin * .05 * wa;
        }
        p.vx = (p.vx + ax * dt) * damp; p.vy = (p.vy + ay * dt) * damp;
        p.x += p.vx * dt; p.y += p.vy * dt;
      } else { p.x = hx; p.y = hy; }

      let w = live || atPtr ? 1 - d / glowR : 0; w = w > 0 ? w * w * (3 - 2 * w) : 0;
      if (tg) w *= 1 - be;
      if (burst) {
        const strength = clamp(1 - (t - burst.at) / 620, 0, 1);
        const bw = clamp(1 - Math.hypot(burst.x - p.x, burst.y - p.y) / (R * .8), 0, 1) * strength;
        w = 1 - (1 - w) * (1 - bw * .7);
        if (!strength) burst = null;
      }
      // Dashes point along a slow ambient flow, then swing to point at the pointer as they gather,
      // or along their petal vein once they belong to the lily.
      const a = p.base + Math.sin(t / 9000 + p.ph) * .4;
      let bx = Math.cos(a), by = Math.sin(a);
      if (bx * nx + by * ny < 0) { bx = -bx; by = -by; }
      let tx = nx, ty = ny;
      if (tg) {
        const la = tg.ang + sa + rot;
        let lx = Math.cos(la), ly = Math.sin(la);
        if (lx * bx + ly * by < 0) { lx = -lx; ly = -ly; }
        bx = bx * (1 - be) + lx * be; by = by * (1 - be) + ly * be;
        tx = tx * (1 - be) + lx * be; ty = ty * (1 - be) + ly * be;
      }
      if (messageMix > .001 && p.mt) {
        let mx = Math.cos(p.mt.ang), my = Math.sin(p.mt.ang);
        if (mx * bx + my * by < 0) { mx = -mx; my = -my; }
        bx = bx * (1 - messageMix) + mx * messageMix; by = by * (1 - messageMix) + my * messageMix;
        tx = tx * (1 - messageMix) + mx * messageMix; ty = ty * (1 - messageMix) + my * messageMix;
      }
      const k2 = simulate ? .15 * dt : 1;
      p.ox += ((bx * (1 - w) + tx * w) - p.ox) * k2;
      p.oy += ((by * (1 - w) + ty * w) - p.oy) * k2;
      const om = Math.hypot(p.ox, p.oy) || 1, ux = p.ox / om, uy = p.oy / om;

      const speed = Math.hypot(p.vx, p.vy);
      let len = Math.min(13, 3.5 + p.tone * 2 + w * 6 + speed * 1.2);
      let lw = 1.45 + .4 * w, spec = 0, band = 0;
      if (tg) band = tg.band * 260 * be;                  // the colour bends with the petals

      // Tin: a cool grey with a faint glitter, as light catches facets of crumpled foil.
      const glit = Math.pow(Math.max(0, Math.sin(t / (3200 + p.ph * 480) + p.ph * 11)), 5);
      const tw = Math.sin(t / 1500 + p.ph * 17), flash = tw > .995 ? (tw - .995) / .005 : 0;
      let lit = dark ? 64 + p.tone * 16 + 10 * glit + 22 * flash : 40 + p.tone * 12 + 10 * glit + 16 * flash;
      let sat = 7;
      let hue = 218;
      // Rainbow light moving through the tin.
      const g = (((p.x * DX + p.y * DY + shift + band) % PERIOD) + PERIOD) % PERIOD;
      let rw = 0;
      if (g < BAND) { const r = g / BAND; rw = Math.pow(Math.sin(Math.PI * r), .7); hue = tg ? 328 + 299 * r : 252 + 48 * r; }
      // The pointer carries its own light: colour by distance, as before.
      const wd = w * w;
      if (wd > rw) { hue = tg ? 330 + 300 * clamp(d / glowR, 0, 1) + Math.sin(t / 2500 + p.ph) * 9 : 252 + 48 * clamp(d / glowR, 0, 1); rw = wd; }
      hue = (hue + 720) % 360;
      sat += rw * (dark ? 84 : 80);
      lit += rw * (tg ? 2 : -4);
      let alpha = Math.min(.9, ((dark ? .28 : .38) + .16 * p.tone) * calm + .5 * w + .14 * rw);

      if (tg) {
        // Keep the flower silver-white; the moving band lays saturated holographic colour over its tin.
        len += ((2.6 + 3.4 * tg.len * (.8 + .4 * p.tone)) * lenK - len) * be;
        const s1 = (tg.x * SPX + tg.y * SPY - sweep) / .16;
        spec = Math.exp(-s1 * s1);
        const silver = dark ? 76 + p.tone * 12 : lit;
        lit = lit * (1 - be) + (silver + 5 + 4 * tg.hi + (dark ? 26 : 18) * spec) * be;
        sat = sat * (1 - be) + Math.max(0, sat - 42 * spec) * be;
        alpha = alpha * (1 - be) + Math.min(.95, .5 + .38 * tg.hi + .3 * spec) * (narrow ? .85 : 1) * be;
        lw += ((.8 + .5 * tg.hi + (tg.st ? .6 : 0)) - lw) * be;
      }
      sat = clamp(sat, 0, 100); lit = clamp(lit, 0, 94);
      const col = `hsl(${hue | 0} ${sat | 0}% ${lit | 0}%)`;

      ctx.beginPath();
      ctx.moveTo(p.x - ux * len / 2, p.y - uy * len / 2);
      ctx.lineTo(p.x + ux * len / 2, p.y + uy * len / 2);
      if (tg && dark && be > .25) {               // a soft halo, as light bleeds off bright foil
        ctx.globalAlpha = alpha * .14 * be;
        ctx.lineWidth = lw + 2.6;
        ctx.strokeStyle = col;
        ctx.stroke();
      }
      ctx.globalAlpha = alpha;
      ctx.lineWidth = lw;
      ctx.strokeStyle = col;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  let lastPaint = 0;
  function loop(now) {
    rafId = requestAnimationFrame(loop);
    if (now - lastPaint < frameMs()) return;
    const dt = clamp((now - last) / 16.667 || 1, .2, 2.5);
    last = lastPaint = now;
    render(now, true, dt);
  }
  const start = () => { if (still || rafId || document.hidden) return; last = performance.now(); rafId = requestAnimationFrame(loop); };
  const stop = () => { cancelAnimationFrame(rafId); rafId = 0; };
  const paintStatic = () => {
    if (!still) return;
    clearTimeout(staticTimer);
    render(performance.now(), false, 1);
    if (!document.hidden) staticTimer = setTimeout(paintStatic, 1000);
  };

  build();
  still ? paintStatic() : start();

  // Rebuild only when the canvas really changes size. Tablet toolbars do not change it.
  let bw = W, bh = H;
  new ResizeObserver(() => {
    if (Math.abs(canvas.clientWidth - bw) < 2 && Math.abs(canvas.clientHeight - bh) < 2) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { build(); bw = W; bh = H; paintStatic(); }, 140);
  }).observe(canvas);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { stop(); clearTimeout(staticTimer); }
    else { start(); paintStatic(); }
  });

  // Mouse and pen come through pointer events. Touch comes through touch events, which keep firing while the page scrolls.
  addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    ptr.x = e.clientX; ptr.y = e.clientY; mouseIn = true; lastMove = lastActivity = performance.now();
  }, { passive: true });
  document.documentElement.addEventListener("mouseleave", () => { mouseIn = false; });
  addEventListener("blur", () => { mouseIn = false; });
  const touch = e => { const f = e.touches[0]; if (!f) return; ptr.x = f.clientX; ptr.y = f.clientY; touchHold = Infinity; lastMove = lastActivity = performance.now(); };
  addEventListener("touchstart", touch, { passive: true });
  addEventListener("touchmove", touch, { passive: true });
  const lift = () => { lastActivity = performance.now(); touchHold = lastActivity + MOVE_MS; };
  addEventListener("touchend", lift, { passive: true });
  addEventListener("touchcancel", lift, { passive: true });
  addEventListener("scroll", () => { lastActivity = performance.now(); }, { passive: true });
  addEventListener("keydown", () => { lastActivity = performance.now(); }, { passive: true });
  addEventListener("pointerdown", e => {
    if (e.isPrimary === false || e.button > 0) return;
    lastActivity = performance.now();
    burst = { x: e.clientX, y: e.clientY, at: lastActivity };
  }, { passive: true });

  const toggle = document.getElementById("tt");
  if (toggle) toggle.addEventListener("click", () => {
    const theme = light() ? "dark" : "light";
    html.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch (_) { /* Storage may be unavailable. */ }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === "light" ? "#F1EEE5" : "#07080B";
    paintStatic();
  });
})();
