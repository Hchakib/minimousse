"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

type CTA = { label: string; href?: string; onClick?: () => void };

type Props = {
  images: string[];
  descriptions?: string[]; // optionnel — un texte par image
  height?: string;         // "100vh" par défaut
  intervalMs?: number;     // 3600 ms par défaut (plus nerveux)
  startIndex?: number;
  overlayTitle?: string;
  overlaySubtitle?: string;
  ctas?: CTA[];
  className?: string;
};

export default function AutoFadeCarousel({
  images,
  descriptions = [],
  height = "100vh",
  intervalMs = 3600,
  startIndex = 0,
  overlayTitle = "Mini-Mousse",
  overlaySubtitle = "Jeux gonflables, mascottes & éclats de rire",
  ctas = [
    { label: "🎈 Voir nos jeux", href: "/jeuxGonflables" },
    { label: "🎟 Réserver maintenant", href: "/reserver" },
  ],
  className = "",
}: Props) {
  const slides = useMemo(() => images.filter(Boolean), [images]);
  const [active, setActive] = useState(startIndex % Math.max(slides.length, 1));
  const [running, setRunning] = useState(true);
  const timerRef = useRef<number | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);

  // autoplay
  useEffect(() => {
    if (!running || slides.length <= 1) return;
    timerRef.current = window.setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, intervalMs);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      timerRef.current = null;
    };
  }, [running, intervalMs, slides.length]);

  // pause on hover/focus
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const pause = () => setRunning(false);
    const play = () => setRunning(true);
    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", play);
    el.addEventListener("focusin", pause);
    el.addEventListener("focusout", play);
    return () => {
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", play);
      el.removeEventListener("focusin", pause);
      el.removeEventListener("focusout", play);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    setRunning(false);
    setActive((i) => (i + dir + slides.length) % slides.length);
  };

  return (
    <section
      ref={rootRef}
      className={`mmHero ${className}`}
      style={{ height }}
      aria-roledescription="carousel"
      aria-label="Diaporama Mini-Mousse"
    >
      {/* décor pastel + stickers */}
      <div className="mmHero__backGlow" aria-hidden />
      <div className="mmHero__stars" aria-hidden />
      <div className="mmHero__balloons" aria-hidden />

      {/* slides */}
      <div className="mmHero__viewport" role="group" aria-live="polite">
        {slides.map((src, i) => (
          <div
            key={src + i}
            className={`mmHero__slide ${i === active ? "is-active" : ""}`}
            style={{ backgroundImage: `url(${src})` }}
            aria-hidden={i === active ? "false" : "true"}
          >
            <div className="mmHero__kenburns" />
            {/* gradient scrim pour lisibilité */}
            <div className="mmHero__scrim" />
          </div>
        ))}
      </div>

      {/* overlay central */}
      <div className="mmHero__overlay">
        <h1 className="mmHero__title">
          <span className="mmHero__sticker">★</span>
          {overlayTitle}
          <span className="mmHero__sticker">★</span>
        </h1>
        {overlaySubtitle && (
          <p className="mmHero__subtitle">{overlaySubtitle}</p>
        )}

        {/* fiche description si dispo */}
        {descriptions[active] && (
          <div className="mmHero__card" role="note" aria-live="polite">
            <span className="mmHero__chip">✨ Populaire</span>
            <p className="mmHero__cardText">{descriptions[active]}</p>
          </div>
        )}

        {/* CTA */}
        <div className="mmHero__ctas">
          {ctas.map((c, i) =>
            c.href ? (
              <a key={i} href={c.href} className={`mmBtn ${i ? "ghost" : "primary"}`}>
                <span className="mmBtn__gel" />
                {c.label}
              </a>
            ) : (
              <button key={i} onClick={c.onClick} className={`mmBtn ${i ? "ghost" : "primary"}`}>
                <span className="mmBtn__gel" />
                {c.label}
              </button>
            )
          )}
        </div>
      </div>

      {/* contrôles + puces */}
      <div className="mmHero__controls" aria-label="Contrôles du carrousel">
        <button className="mmCtrl" onClick={() => go(-1)} aria-label="Précédent">⟵</button>
        <button
          className="mmCtrl"
          onClick={() => setRunning((r) => !r)}
          aria-label={running ? "Mettre en pause" : "Relancer l’animation"}
        >
          {running ? "⏸" : "▶"}
        </button>
        <button className="mmCtrl" onClick={() => go(1)} aria-label="Suivant">⟶</button>
      </div>

      <div className="mmHero__dots" role="tablist" aria-label="Aller à la diapositive">
        {slides.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === active}
            aria-label={`Diapositive ${i + 1}`}
            className={`mmDot ${i === active ? "is-active" : ""}`}
            onClick={() => {
              setRunning(false);
              setActive(i);
            }}
          />
        ))}
      </div>

      {/* hint scroll */}
      <a href="#after-hero" className="mmHero__scroll" aria-label="Descendre">
        <span className="mmHero__scrollDot" />
      </a>

      {/* ====== CSS interne (tout-en-un) ====== */}
      <style>{`
@import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600;700&display=swap');

:root{
  --ink:#0b1220;
  --muted:#5b667a;
  --p1:#fdf2f8;  /* rose clair */
  --p2:#e0f2fe;  /* bleu clair */
  --p3:#fde68a;  /* jaune doux */
  --cta:#1aa9ce; /* aqua */
  --cta2:#ff7ac7;/* rose vif */
  --ring:rgba(15,18,32,.13);
}

/* full-bleed */
.mmHero{
  position: relative;
  width: 100vw; max-width: 100vw;
  left: 50%; right: 50%; margin-left: -50vw; margin-right: -50vw;
  overflow: hidden; border-radius: 0; box-shadow: none; isolation: isolate;
  font-family: Fredoka, system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
}

/* halos pastels */
.mmHero__backGlow{
  position:absolute; inset:auto 0 0 0; height: 12px; pointer-events:none; z-index:1;
  background: linear-gradient(90deg, var(--p1), var(--p2), var(--p3));
  filter: blur(12px); opacity:.85;
}

/* stickers animés */
.mmHero__stars, .mmHero__balloons{ position:absolute; inset:0; pointer-events:none; z-index:0; background-repeat:no-repeat; }
.mmHero__stars{
  background-image:
    radial-gradient(10px 10px at 12% 24%, rgba(255,255,255,.9), transparent 60%),
    radial-gradient(14px 14px at 80% 18%, rgba(255,255,255,.9), transparent 60%),
    radial-gradient(8px 8px   at 65% 72%, rgba(255,255,255,.8), transparent 60%);
  animation: float 12s ease-in-out infinite;
}
.mmHero__balloons{
  background-image:
    radial-gradient(18px 22px at 18% 80%, rgba(255,192,203,.75), transparent 62%),
    radial-gradient(18px 22px at 86% 70%, rgba(173,216,230,.75), transparent 62%);
  animation: float 16s ease-in-out infinite reverse;
}
@keyframes float{ 0%,100%{ transform:translateY(0) } 50%{ transform:translateY(-10px) } }

.mmHero__viewport{ position:absolute; inset:0; }
.mmHero__slide{
  position:absolute; inset:0; opacity:0; transition: opacity 1000ms ease;
  background-size: cover; background-position: center; filter: saturate(1.04) contrast(1.03);
}
.mmHero__slide.is-active{ opacity:1; z-index:2; }

/* Ken Burns + scrim vertical multi-dégradés pour rendre le texte très visible */
.mmHero__kenburns{
  position:absolute; inset:-4%; background:inherit; background-size:inherit; background-position:inherit;
  transform: scale(1.02); animation: kb 7s ease-in-out forwards; will-change: transform;
}
.mmHero__slide:nth-child(even) .mmHero__kenburns{ animation-direction: reverse; }
@keyframes kb{ 0%{ transform: scale(1.07) translate3d(-8px,-6px,0) } 100%{ transform: scale(1.14) translate3d(8px,6px,0) } }

.mmHero__scrim{
  position:absolute; inset:0;
  background:
    linear-gradient(180deg, rgba(0,0,0,.25) 0%, rgba(0,0,0,.18) 35%, rgba(0,0,0,.10) 55%, rgba(0,0,0,.28) 100%),
    radial-gradient(60% 40% at 50% 70%, rgba(0,0,0,.22), transparent 70%);
}

/* overlay */
.mmHero__overlay{
  position:relative; z-index:3; height:100%;
  display:grid; place-items:center; text-align:center;
  padding: clamp(16px, 3vw, 42px);
  color:#fff; /* texte blanc par défaut, grâce au scrim */
}

/* titre enfantin très lisible */
.mmHero__title{
  margin:0; line-height:1.02;
  font-size: clamp(36px, 6vw, 86px);
  padding: .22em .9em;
  border-radius: 999px;
  background:
    linear-gradient(180deg, rgba(255,255,255,.18), rgba(255,255,255,.08)),
    linear-gradient(90deg, rgba(139,233,255,.45), rgba(255,209,241,.45));
  box-shadow: 0 20px 50px rgba(0,0,0,.25);
  text-shadow: 0 3px 10px rgba(0,0,0,.35);
  backdrop-filter: blur(4px) saturate(1.2);
  display:inline-flex; align-items:center; gap:.6ch;
}
.mmHero__sticker{
  color: #ffd1f1;
  filter: drop-shadow(0 3px 8px rgba(255,122,199,.6));
}

/* sous-titre bien contrasté */
.mmHero__subtitle{
  margin: 14px 0 18px;
  font-size: clamp(16px, 2vw, 22px);
  color: rgba(255,255,255,.92);
  text-shadow: 0 2px 8px rgba(0,0,0,.35);
}

/* carte description */
.mmHero__card{
  position: relative; display:inline-block; max-width:min(85ch, 90vw);
  margin: 6px 0 16px; padding: 12px 16px 12px 44px;
  color:#162033; background: rgba(255,255,255,.96);
  border: 1px solid var(--ring); border-radius: 16px;
  box-shadow: 0 16px 42px rgba(0,0,0,.18);
  animation: cardPop .35s ease-out both;
}
@keyframes cardPop{ from{ transform: translateY(8px); opacity:0 } to{ transform:none; opacity:1 } }
.mmHero__chip{
  position:absolute; left:-10px; top:-10px; z-index:1;
  padding:6px 10px; border-radius:999px; font-weight:800; font-size:12px; color:#fff;
  background: linear-gradient(90deg, var(--cta), var(--cta2));
  box-shadow: 0 10px 24px rgba(255,122,199,.35);
}
.mmHero__cardText{ margin:0; font-size: clamp(13px, 1.4vw, 16px) }

/* CTAs gélifiés */
.mmHero__ctas{ display:inline-flex; gap:12px; flex-wrap:wrap; justify-content:center; margin-top:8px; }
.mmBtn{
  position:relative; isolation:isolate;
  -webkit-tap-highlight-color: transparent;
  padding: 14px 22px; border-radius:999px; font-weight:900; font-size:16px; letter-spacing:.2px;
  border:2px solid transparent; cursor:pointer; transform: translateY(0);
  transition: transform .14s ease, filter .18s ease, box-shadow .18s ease;
  text-decoration:none;
}
.mmBtn.primary{
  color:#0b1220;
  background: linear-gradient(180deg, #ffffff, #ecfbff);
  border-color: var(--cta);
  box-shadow: 0 14px 30px rgba(26,169,206,.30);
}
.mmBtn.ghost{
  color:#8b0f53;
  background: linear-gradient(180deg, #ffffff, #ffe6f5);
  border-color: var(--cta2);
  box-shadow: 0 14px 30px rgba(255,122,199,.30);
}
.mmBtn:hover{ transform: translateY(-2px); filter: saturate(1.06) }
.mmBtn:active{ transform: translateY(0) }
/* gel glow */
.mmBtn__gel{
  position:absolute; inset:auto 12% -10px 12%; height:26px; border-radius:999px; z-index:-1;
  background: radial-gradient(40% 60% at 50% 10%, rgba(255,255,255,.9), transparent 70%),
              linear-gradient(90deg, var(--cta), var(--cta2));
  filter: blur(14px); opacity:.55; animation: gel 2.4s ease-in-out infinite alternate;
}
@keyframes gel{ from{ transform: scaleX(.9) } to{ transform: scaleX(1.08) } }

/* contrôles & dots */
.mmHero__controls{ position:absolute; inset:auto 16px 16px auto; z-index:4; display:flex; gap:8px; }
.mmCtrl{
  width:46px; height:46px; border-radius:50%; border:1px solid var(--ring);
  background: rgba(255,255,255,.95); font-size:18px; cursor:pointer;
  box-shadow: 0 10px 28px rgba(0,0,0,.12);
}

.mmHero__dots{ position:absolute; inset:auto 0 16px 0; z-index:4; display:flex; justify-content:center; gap:8px; }
.mmDot{
  width:10px; height:10px; border-radius:50%;
  background: rgba(255,255,255,.7); border:1px solid var(--ring);
  box-shadow: 0 3px 10px rgba(0,0,0,.10);
}
.mmDot.is-active{ background: linear-gradient(90deg, var(--cta), var(--cta2)); }

/* hint scroll */
.mmHero__scroll{
  position:absolute; left:50%; bottom:24px; transform:translateX(-50%);
  width:28px; height:46px; border-radius:16px; text-decoration:none;
  border:2px solid rgba(255,255,255,.9); background: rgba(255,255,255,.3);
  display:grid; place-items:center; z-index:4; box-shadow: 0 10px 30px rgba(0,0,0,.18);
}
.mmHero__scrollDot{
  width:6px; height:6px; border-radius:50%; background:#fff;
  animation: scrollDot 1.5s ease-in-out infinite;
}
@keyframes scrollDot{ 0%{ transform: translateY(-6px); opacity:.9 } 100%{ transform: translateY(8px); opacity:.25 } }

/* reduce motion */
@media (prefers-reduced-motion: reduce){
  .mmHero__slide, .mmHero__kenburns, .mmHero__stars, .mmHero__balloons, .mmHero__scrollDot, .mmBtn__gel { animation:none; transition:none; }
}
      `}</style>
    </section>
  );
}
