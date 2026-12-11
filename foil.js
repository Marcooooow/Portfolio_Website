// Holographic foil driver.
// Every foil surface (text, borders, fills, underlines) reads three shared numbers from CSS:
//   --ph  colour flow   : drifts on its own, rises with scroll position, leans toward the pointer
//   --pv  vertical tilt : follows scroll and the pointer's height, so the bands shear like real foil
//   --gl  glint         : a white sheen that sweeps across every few seconds
// Each element also gets --ey (its page offset) so neighbours never show the same colour at once,
// and --hot / --hx / --hy while the pointer is over a button, chip or card (the light that follows you).
(() => {
  const root = document.documentElement, rs = root.style;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = matchMedia("(pointer: coarse)").matches;
  const IDLE = 2.4;        // colour flow, phase units per second when nothing is happening
  const SWEEP = 17;        // glint speed, units per second (one pass roughly every nine seconds)
  const PERIOD = 150;      // the glint tile repeats every 150 units
  const lite = () => root.dataset.perf === "lite";
  const gap = () => lite() ? 100 : coarse ? 50 : 30;   // fewer global gradient updates on touch and low-end devices
  const wrap = (v, m) => ((v % m) + m) % m;

  const route = document.getElementById("rg");   // the hero route line's gradient
  let sy = scrollY, px = .5, py = .5, tx = .5, ty = .5;
  let clock = 0, last = 0, wrote = -1e9, raf = 0;
  const state = { ph: 0 };
  window.foil = { get phase() { return state.ph; } };   // bg.js tints the sprinkles from this

  function write() {
    const ph = clock * IDLE + sy * .055 + (px - .5) * 36;
    const pv = sy * .022 + (py - .5) * 26 + Math.sin(clock / 11) * 14;
    const gl = wrap(clock * SWEEP + sy * .09 + (px - .5) * 40, PERIOD);
    state.ph = ph;
    rs.setProperty("--ph", ph.toFixed(2));
    rs.setProperty("--pv", pv.toFixed(2));
    rs.setProperty("--gl", gl.toFixed(2));
    rs.setProperty("--dx", ((px - .5) * 3 + Math.sin(clock / 9) * .6).toFixed(2) + "px");
    if (route) route.setAttribute("gradientTransform", `translate(${(-ph * 5).toFixed(1)} 0)`);
  }

  let lr = 0, ft = 0, fn = 0;
  function loop(now) {
    raf = requestAnimationFrame(loop);
    const fr = now - lr; lr = now;
    if (!lite() && fr < 250 && ++fn > 20) { ft += fr; if (fn === 140) { if (ft / 120 > 40) { root.dataset.perf = "lite"; try { localStorage.perf = "lite"; } catch (e) {} dispatchEvent(new Event("perf")); } ft = fn = 0; } }
    if ((coarse || lite()) && now - wrote < gap()) return;
    const dt = Math.min(.1, (now - last) / 1000 || .016);
    last = now;
    clock += dt;
    sy += (scrollY - sy) * (1 - Math.exp(-dt / .16));    // eased, so a flick of the wheel leaves a trail of colour
    px += (tx - px) * (1 - Math.exp(-dt / .35));
    py += (ty - py) * (1 - Math.exp(-dt / .35));
    if (now - wrote >= gap()) { write(); wrote = now; }
  }
  const start = () => { if (still || raf || document.hidden) return; last = performance.now(); raf = requestAnimationFrame(loop); };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
  if (still) { rs.setProperty("--gl", "100"); } else { write(); start(); }

  // Pointer: leans the whole sheet, and lights the one control or card underneath it.
  const HOT = ".btn,.chip,.card,.cert,.tt";
  let hot = null;
  const cool = () => { if (hot) { hot.style.setProperty("--hot", "0"); hot = null; } };
  addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    tx = e.clientX / innerWidth; ty = e.clientY / innerHeight;
    const el = e.target instanceof Element ? e.target.closest(HOT) : null;
    if (el !== hot) { cool(); hot = el; if (hot) hot.style.setProperty("--hot", "1"); }
    if (hot) {
      const r = hot.getBoundingClientRect();
      hot.style.setProperty("--hx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
      hot.style.setProperty("--hy", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
    }
  }, { passive: true });
  root.addEventListener("mouseleave", cool);
  addEventListener("blur", cool);

  // Page offsets. The site draws its lists from JavaScript, so re-tag whenever the DOM or the layout changes.
  const TAG = "h1,h2,h3,.btn,.chip,.card,.cert,section>.wrap,footer>.wrap,.links a,.rail i";
  let queued = 0;
  const tag = () => {
    queued = 0;
    const top = scrollY;
    document.querySelectorAll(TAG).forEach(el => el.style.setProperty("--ey", Math.round(el.getBoundingClientRect().top + top)));
  };
  const queue = () => { if (!queued) queued = requestAnimationFrame(tag); };
  new MutationObserver(queue).observe(document.body, { childList: true, subtree: true });
  addEventListener("resize", queue);
  addEventListener("load", queue);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(queue);
  queue();
})();
