"use strict";
/* Sonidos originales generados con Web Audio y animaciones. No hay archivos de audio. */
/* Sonidos propios (opcional): crea una carpeta "sonidos" junto a index.html, pon ahí tus archivos
   (.wav, .mp3 u .ogg) y escribe su nombre entre las comillas. Los que dejes vacíos usan el sonido incluido. */
const SONIDOS_PROPIOS = {
  marcar: "",      // al marcar una tarea
  desmarcar: "",   // al desmarcarla
  parte: "",       // al cambiar de pestaña
  abrir: "",       // al abrir una solución o una imagen
  cerrar: "",      // al cerrar una solución
  zona: "",        // al completar una zona
  final: ""        // al completar un capítulo
};
const FX = (() => {
  const quieto = matchMedia("(prefers-reduced-motion:reduce)");
  let ctx = null, activo = true;
  try { activo = localStorage.getItem("guia-deltarune-sonido") !== "no"; } catch (e) {}
  function nota(f, t, d, onda = "square", v = .05, fin = f) {
    const o = ctx.createOscillator(), g = ctx.createGain(), i = ctx.currentTime + t;
    o.type = onda; o.frequency.setValueAtTime(f, i); o.frequency.exponentialRampToValueAtTime(fin, i + d);
    g.gain.setValueAtTime(v, i); g.gain.exponentialRampToValueAtTime(.0001, i + d);
    o.connect(g).connect(ctx.destination); o.start(i); o.stop(i + d);
  }
  const S = {
    marcar() { nota(392, 0, .07); nota(587, .06, .07); nota(880, .12, .16); },
    desmarcar() { nota(330, 0, .14, "square", .04, 165); },
    parte() { nota(220, 0, .09, "triangle", .12, 440); nota(660, .08, .1, "triangle", .09); },
    abrir() { nota(520, 0, .05, "triangle", .1, 700); },
    cerrar() { nota(520, 0, .06, "triangle", .08, 330); },
    zona() { [294, 370, 440, 587].forEach((f, i) => nota(f, i * .09, .18)); },
    final() { [262, 330, 392, 494, 440, 587, 784].forEach((f, i) => { nota(f, i * .12, .26); nota(f / 2, i * .12, .26, "triangle", .1); }); }
  };
  function suena(n) {
    if (!activo) return;
    if (SONIDOS_PROPIOS[n]) { const a = new Audio("sonidos/" + SONIDOS_PROPIOS[n]); a.volume = .5; a.play().catch(() => sintetiza(n)); return; }
    sintetiza(n);
  }
  function sintetiza(n) {
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); S[n](); } catch (e) {}
  }
  function chispas(x, y, n = 12, fuerza = 90) {
    if (quieto.matches) return;
    for (let i = 0; i < n; i++) {
      const e = document.createElement("i"), a = Math.PI * 2 * i / n + Math.random() * .5, r = fuerza * (.5 + Math.random() * .6);
      e.className = "chispa"; e.textContent = "♦♠♥♣"[i % 4]; e.style.cssText = `left:${x}px;top:${y}px;color:${i % 2 ? "var(--c)" : "var(--oro)"}`;
      document.body.append(e);
      e.animate([{ transform: "translate(-50%,-50%) scale(1.2)", opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r + 40}px) rotate(${r * 3}deg) scale(.4)`, opacity: 0 }], { duration: 700 + r * 2, easing: "cubic-bezier(.1,.7,.4,1)" }).finished.then(() => e.remove(), () => e.remove());
    }
  }
  function lluvia() {
    if (quieto.matches) return;
    for (let i = 0; i < 60; i++) {
      const e = document.createElement("i"); e.className = "chispa"; e.textContent = "♦♠♥♣"[i % 4];
      e.style.cssText = `left:${Math.random() * 100}vw;top:-40px;font-size:${20 + Math.random() * 26}px;color:${["var(--c)", "var(--oro)", "#fff"][i % 3]}`; document.body.append(e);
      e.animate([{ transform: "none" }, { transform: `translateY(110vh) rotate(${400 * (Math.random() - .5)}deg)` }], { duration: 1800 + Math.random() * 1500, delay: Math.random() * 700, fill: "both", easing: "ease-in" }).finished.then(() => e.remove(), () => e.remove());
    }
  }
  function boton() { const b = document.querySelector("#sonido"); b.textContent = activo ? "Sonido: sí" : "Sonido: no"; b.setAttribute("aria-pressed", activo); }
  document.querySelector("#sonido").addEventListener("click", () => { activo = !activo; try { localStorage.setItem("guia-deltarune-sonido", activo ? "si" : "no"); } catch (e) {} boton(); suena("marcar"); });
  boton();
  return { suena, chispas, lluvia };
})();
