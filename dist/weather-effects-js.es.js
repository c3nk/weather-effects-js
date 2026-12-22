function c(t, e) {
  const i = Number.isFinite(t) ? t : e;
  return Math.min(100, Math.max(0, i));
}
function y(t) {
  const e = document.createElement("div");
  e.style.cssText = "position:absolute;inset:0;overflow:hidden;pointer-events:none";
  const i = c(t.intensity, 60), a = c(t.density, 40), o = c(t.windSpeed, 10), d = Math.round(a * 2.7), s = t.mode === "night" ? "rgba(147,197,253,.85)" : "rgba(30,58,138,.85)";
  for (let n = 0; n < d; n++) {
    const u = document.createElement("i"), h = Math.random() * 100, l = Math.round(8 + Math.random() * 14), m = (Math.random() * -2).toFixed(2), p = 0.9 - Math.min(0.6, i / 200) + Math.random() * 0.6, f = (o * 0.35).toFixed(1);
    u.style.cssText = `position:absolute;top:-10%;left:${h}%;width:1px;height:${l}px;background:${s};opacity:${0.35 + Math.random() * 0.55};--wind-drift:${f}vw;animation:rainFall ${p}s ${m}s linear infinite`, e.appendChild(u);
  }
  const r = document.createElement("style");
  return r.textContent = "@keyframes rainFall{to{transform:translate3d(var(--wind-drift),120vh,0)}}", t.container.appendChild(r), t.container.appendChild(e), () => {
    r.remove(), e.remove();
  };
}
function x(t) {
  const e = document.createElement("div");
  e.style.cssText = "position:absolute;inset:0;overflow:hidden;pointer-events:none";
  const i = c(t.intensity, 50), a = c(t.density, 40), o = c(t.windSpeed, 10), d = Math.round(a * 1.2);
  for (let r = 0; r < d; r++) {
    const n = document.createElement("i"), u = Math.random() * 100, h = (1.5 + Math.random() * 2.5).toFixed(1), l = (Math.random() * -3).toFixed(2), m = 3.5 - Math.min(2, i / 40) + Math.random(), p = (o * 0.6).toFixed(1);
    n.style.cssText = `position:absolute;top:-10%;left:${u}%;width:${h}px;height:${h}px;background:#fff;border-radius:9999px;opacity:${0.6 + Math.random() * 0.4};--wind-drift:${p}vw;animation:snowFall ${m}s ${l}s linear infinite`, e.appendChild(n);
  }
  const s = document.createElement("style");
  return s.textContent = "@keyframes snowFall{to{transform:translate3d(var(--wind-drift),110vh,0)}}", t.container.appendChild(s), t.container.appendChild(e), () => {
    s.remove(), e.remove();
  };
}
function g(t) {
  const e = document.createElement("div");
  e.style.cssText = "position:absolute;inset:0;overflow:hidden;pointer-events:none";
  const i = c(t.intensity, 50), a = c(t.windSpeed, 10), o = 6 + Math.round(i / 6), d = 5 + a / 2, s = 0.25 + i / 200, r = (u, h) => {
    const l = document.createElement("div"), m = t.mode === "night" ? "rgba(203,213,225,.42)" : "rgba(255,255,255,.5)";
    return l.style.cssText = `position:absolute;inset:-10%;background:radial-gradient(60% 40% at 50% 20%, ${m}, transparent 60%),radial-gradient(70% 50% at 20% 80%, ${m}, transparent 60%);filter:blur(${o}px);opacity:${s};--fog-start:-${d}%;--fog-end:${d}%;animation:fogMove ${u > 1 ? 16 : 12}s ${-h}s ease-in-out infinite alternate`, l;
  };
  e.appendChild(r(1, Math.random() * 10)), e.appendChild(r(1.4, Math.random() * 14));
  const n = document.createElement("style");
  return n.textContent = "@keyframes fogMove{from{transform:translateX(var(--fog-start))} to{transform:translateX(var(--fog-end))}}", t.container.appendChild(n), t.container.appendChild(e), () => {
    n.remove(), e.remove();
  };
}
function v(t) {
  const e = document.createElement("div");
  e.style.cssText = "position:absolute;inset:0;overflow:hidden;pointer-events:none;display:grid;place-items:center";
  const i = 140 + Math.round((t.intensity ?? 60) / 3), a = 30 + Math.round((t.intensity ?? 60) * 0.8), o = document.createElement("div");
  return o.style.width = `${i}px`, o.style.height = `${i}px`, o.style.borderRadius = "9999px", o.style.background = "rgba(255,200,0,.9)", o.style.boxShadow = `0 0 ${a}px ${Math.max(20, a / 2)}px rgba(255,191,0,.35)`, e.appendChild(o), t.container.appendChild(e), () => {
    e.remove();
  };
}
function b(t) {
  const e = document.createElement("div");
  e.style.cssText = "position:absolute;inset:0;pointer-events:none";
  const i = document.createElement("div");
  i.style.cssText = "position:absolute;inset:0;background:rgba(255,255,255,0);mix-blend-mode:screen", e.appendChild(i), t.container.appendChild(e);
  let a = 0;
  const o = /* @__PURE__ */ new Set();
  function d() {
    i.style.background = "rgba(255,255,255,.9)";
    const n = window.setTimeout(() => {
      i.style.background = "rgba(255,255,255,0)", o.delete(n);
    }, 100);
    o.add(n);
  }
  const s = c(t.intensity, 50), r = Math.max(500, 2400 - s * 16);
  return a = window.setInterval(() => {
    if (d(), Math.random() < 0.35) {
      const n = window.setTimeout(() => {
        o.delete(n), d();
      }, 120);
      o.add(n);
    }
  }, r), () => {
    a && clearInterval(a), o.forEach(clearTimeout), o.clear(), e.remove();
  };
}
function w(t) {
  const e = document.createElement("div");
  e.style.cssText = "position:absolute;inset:0;overflow:hidden;pointer-events:none";
  const i = c(t.density, 40), a = c(t.windSpeed, 10), o = Math.round(i / 10), d = t.mode === "night";
  for (let r = 0; r < o; r++) {
    const n = document.createElement("div"), u = Math.random() * 80, h = 5 + Math.random() * 70, l = 0.6 + Math.random() * 0.9, m = Math.max(8, 60 - a * 0.35) + Math.random() * 20, p = (Math.random() * -m).toFixed(2);
    n.style.position = "absolute", n.style.left = u + "%", n.style.top = h + "%", n.style.width = 200 * l + "px", n.style.height = 80 * l + "px", n.style.borderRadius = "999px", n.style.filter = "blur(0.4px)", n.style.opacity = String(0.5 + Math.random() * 0.3), n.style.background = d ? "rgba(203,213,225,.9)" : "rgba(148,163,184,.9)", n.style.boxShadow = "40px 10px 0 10px currentColor, 90px -5px 0 16px currentColor, 120px 8px 0 12px currentColor", n.style.color = d ? "rgba(203,213,225,.65)" : "rgba(148,163,184,.65)", n.style.animation = `cloudDrift ${m}s ${p}s linear infinite`, e.appendChild(n);
  }
  const s = document.createElement("style");
  return s.textContent = "@keyframes cloudDrift{from{transform:translateX(-20vw)}to{transform:translateX(40vw)}}", t.container.appendChild(s), t.container.appendChild(e), () => {
    s.remove(), e.remove();
  };
}
function M(t, e) {
  const a = {
    rain: y,
    snow: x,
    fog: g,
    sun: v,
    lightning: b,
    cloudy: w
  }[t];
  if (!a)
    throw new TypeError(`Unknown weather effect: ${String(t)}`);
  return a(e);
}
export {
  M as createWeatherEffect,
  w as mountCloudy,
  g as mountFog,
  b as mountLightning,
  y as mountRain,
  x as mountSnow,
  v as mountSun
};
