// src/pages/JeuxGonflables.tsx
"use client";

import React, { useEffect, useRef, useCallback, lazy, Suspense } from "react";

const Catalogue = lazy(() => import("../pages/CatalogueSection")); // <-- ajuste le chemin si besoin

export default function JeuxGonflables() {
  const confettiRef = useRef<HTMLDivElement>(null);
  const catalogueRef = useRef<HTMLDivElement>(null);

  const goCatalogue = useCallback(() => {
    catalogueRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  useEffect(() => {
    const host = confettiRef.current;
    if (!host) return;

    const spawn = () => {
      if (!host) return;
      const COUNT = 120;
      const frag = document.createDocumentFragment();
      for (let i = 0; i < COUNT; i++) {
        const s = document.createElement("span");
        const size = 6 + Math.random() * 10;
        s.className = "cf";
        s.style.left = Math.random() * 100 + "%";
        s.style.setProperty("--rx", `${(Math.random() * 520 - 260).toFixed(0)}px`);
        s.style.setProperty("--ry", `${(Math.random() * 120 + 180).toFixed(0)}px`);
        s.style.width = size + "px";
        s.style.height = size + "px";
        s.style.background = COLORS[i % COLORS.length];
        s.style.animationDelay = (Math.random() * 0.25).toFixed(2) + "s";
        frag.appendChild(s);
      }
      host.appendChild(frag);
      setTimeout(() => (host.innerHTML = ""), 1900);
    };

    spawn();
    const id = setInterval(spawn, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <style>{CSS}</style>

      <section className="hero-bleed" aria-labelledby="hero-title">
        {/* fond doux + spotlight */}
        <div className="bg" aria-hidden="true">
          <div className="gradient" />
          <div className="spotlight" />
        </div>

        {/* ballons qui montent */}
        <div className="rise" aria-hidden="true">
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className="rb"
              style={
                {
                  ["--i" as any]: `${i}`,
                  ["--d" as any]: `${i * 0.35}`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* confettis périodiques */}
        <div className="confetti" ref={confettiRef} aria-hidden="true" />

        {/* CONTENU SANS CADRE */}
        <div className="inner plain">
          <h1 id="hero-title" className="title">
            <span className="titleTop">Voici notre inventaire</span>
            <br />
            <span className="shine">de jeux gonflables</span>
          </h1>

          <p className="sub">Taxes incluses • 7j/7 • Installation rapide & sécurisée</p>

          {/* Boutons seuls — pas de wrapper avec fond */}
          <div className="cta">
            {/* Au clic: scroll vers le bloc #catalogue plus bas */}
            <button type="button" className="btn jelly" onClick={goCatalogue}>
              Voir les jeux
            </button>
            <a className="btn ghost" href="/reglements">
              Règlements
            </a>
          </div>
        </div>
      </section>

      {/* === CIBLE DU SCROLL === */}
      <div ref={catalogueRef} id="catalogue" />

      {/* Rendu du composant Catalogue en bas de page */}
      <Suspense fallback={<div style={{ padding: 24 }}>Chargement…</div>}>
        <Catalogue />
      </Suspense>
    </>
  );
}

/* palette confetti */
const COLORS = [
  "#ff4d6d","#ffafcc","#fca311","#ffd166","#70e000","#38bdf8",
  "#4361ee","#b5179e","#06d6a0","#f72585"
];

/* ================= CSS ================= */
const CSS = `
:root{
  --ink:#0b1220; --muted:#334155; --ring:#eaeef4; --white:#fff;
  --radius:28px; --shadow:0 35px 90px rgba(0,0,0,.22);
}

/* smooth scroll natif */
html { scroll-behavior: smooth; }

/* reset */
*{box-sizing:border-box}
html,body,#root{height:100%}
body{margin:0;font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial}

/* HERO */
.hero-bleed{
  position:relative;
  left:50%; right:50%; margin-left:-50vw; margin-right:-50vw; width:100vw;
  overflow:hidden;
  min-height:100vh;
  display:flex; align-items:center;
  padding: clamp(26px,5vw,44px) 0;
}
.inner{ max-width: 1200px; margin: 0 auto; padding: 10px 20px; position:relative; z-index:3; width:100%; }
.inner.plain{ text-align:center; }

/* FOND (gradient + spotlight) */
.bg{ position:absolute; inset:0; z-index:1; pointer-events:none }
.gradient{
  position:absolute; inset:-12% -12% 0 -12%;
  background:
    radial-gradient(60% 50% at 50% 0%,   #dff1ff 0%, transparent 60%),
    radial-gradient(55% 60% at 15% 72%,  #ffdca0 0%, transparent 60%),
    radial-gradient(65% 70% at 85% 75%,  #e4c9ff 0%, transparent 60%),
    radial-gradient(55% 55% at 50% 100%, #ffc7ba 0%, transparent 60%);
  filter: blur(12px) saturate(1.25);
  animation: hues 22s ease-in-out infinite alternate;
}
@keyframes hues{ 0%{ transform:translateY(0) } 100%{ transform:translateY(-3%) } }

.spotlight{
  position:absolute; inset:-20% -20%;
  background: radial-gradient(50% 35% at 60% 25%, rgba(255,255,255,.55), rgba(255,255,255,0) 60%);
  mix-blend-mode: soft-light;
  animation: sweep 12s ease-in-out infinite;
}
@keyframes sweep{
  0%{ transform: translate(-10%, 5%) rotate(0deg) }
  50%{ transform: translate(8%, -6%) rotate(8deg) }
  100%{ transform: translate(-10%, 5%) rotate(0deg) }
}

/* Ballons qui montent */
.rise{ position:absolute; inset:0; pointer-events:none; z-index:2 }
.rb{
  --i:0; --d:0;
  position:absolute;
  bottom:-14vh; left: calc(6% + var(--i)*9%);
  width: clamp(36px, 5.5vw, 68px);
  aspect-ratio: 3/4;
  border-radius: 50% 50% 46% 46% / 58% 58% 42% 42%;
  background:
    radial-gradient(95% 85% at 50% 18%, rgba(255,255,255,.85) 0 28%, rgba(255,255,255,0) 29%),
    linear-gradient(180deg, var(--rs,#ffb7d7), var(--re,#ff4990));
  box-shadow: inset 0 0 0 1.4px rgba(255,255,255,.68);
  transform-origin: 50% 100%;
  animation:
    riseBalloon 11s cubic-bezier(.2,.65,.2,1) infinite,
    sway 3.2s ease-in-out infinite alternate;
  animation-delay: calc(var(--d) * 1s);
  filter: drop-shadow(0 10px 22px rgba(13,23,41,.18));
  opacity:.95;
}
.rb::after{ content:""; position:absolute; left:50%; bottom:-40px; width:2px; height:44px; background: rgba(0,0,0,.15) }
.rb:nth-child(6n+1){ --rs:#ffd3ea; --re:#ff4f90 }
.rb:nth-child(6n+2){ --rs:#ffeba4; --re:#ff9f1c }
.rb:nth-child(6n+3){ --rs:#b2edff; --re:#38bdf8 }
.rb:nth-child(6n+4){ --rs:#c9fbc2; --re:#34d399 }
.rb:nth-child(6n+5){ --rs:#d6ccff; --re:#7a33ff }
.rb:nth-child(6n+6){ --rs:#ffd1ff; --re:#ff63d6 }
@keyframes riseBalloon { 0%{ transform: translateY(0) } 100%{ transform: translateY(-115vh) } }
@keyframes sway { to { transform: translateY(-4px) translateX(10px) } }

/* Confetti */
.confetti{ position:absolute; inset:0; pointer-events:none; overflow:hidden; z-index:4 }
.cf{
  position:absolute; top: 40%;
  transform: translate3d(var(--rx), var(--ry), 0) rotate(0);
  border-radius:4px; opacity:0; will-change: transform, opacity;
  animation: burst .9s cubic-bezier(.18,.82,.25,1) forwards;
}
@keyframes burst{
  0%{ opacity:0; transform: translate3d(0,0,0) rotate(0) }
  12%{ opacity:1 }
  100%{ opacity:0; transform: translate3d(var(--rx), var(--ry), 0) rotate(720deg) }
}

/* Texte & CTA (sans carte) */
.title{ margin: 0 0 8px; line-height:1.06; font-weight:800; letter-spacing:.2px; }
.titleTop{
  font-size: clamp(28px, 5.8vw, 62px);
  background: linear-gradient(90deg,#2f3a8f,#0ea5e9);
  -webkit-background-clip:text; background-clip:text;
  -webkit-text-fill-color: transparent; color: transparent;
  filter: drop-shadow(0 1px 0 rgba(255,255,255,.6));
}
.shine{
  display:inline-block;
  font-size: clamp(34px, 7vw, 82px);
  background: linear-gradient(90deg,#ff5f6d,#ffc371,#6ee7ff,#7a33ff,#ff33b5,#ff5f6d);
  -webkit-background-clip:text; background-clip:text;
  -webkit-text-fill-color: transparent; color: transparent;
  background-size: 300% 100%;
  animation: gloss 6s linear infinite;
}
@keyframes gloss{ to{ background-position:300% 0 } }

.sub{ margin:12px 0 18px; color:#334155; font-size: clamp(16px,2.6vw,20px) }

/* >>> Aucun cadre autour des boutons <<< */
.cta{
  display:flex; gap:12px; justify-content:center; margin-top:18px;
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}
.btn{
  display:inline-block; padding:12px 18px; border-radius:14px; font-weight:800; text-decoration:none;
  color:#04121b; background:linear-gradient(180deg,#5dd3ff,#1fb6ff);
  box-shadow:0 18px 36px rgba(31,182,255,.35);
  border:1px solid rgba(0,0,0,.04);
  transition: transform .15s ease, filter .2s ease;
}
.btn.jelly:hover{ transform: translateY(-2px) scale(1.03) }
.btn.ghost{ background:#fff; color:#0f172a; border:1px solid rgba(2,6,23,.08) }

/* perf / accessibilité */
@media (prefers-reduced-motion: reduce){
  .gradient,.rb,.cf,.shine,.spotlight{ animation:none }
}
`;
