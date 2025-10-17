import React from "react";

const TransportJeuxCommerciaux: React.FC = () => {
  const suvImage = "suv.jpg";
  const minivanImage = "mini-fourg.jpg";
  const hatchbackImage = "hatchback.jpg";
  const sedanImage = "berlin.jpg";
  const trailerImage = "remorque.jpg";
  const castleImage = "chateau.jpg";

  return (
    <section className="tjc-pro" aria-label="Options de transport">
      <div className="tjc-bg" aria-hidden />
      <div className="tjc-bokeh" aria-hidden />

      {/* --------- Carte 1 --------- */}
      <article className="tjc-card"  role="group" aria-label="Transport commercial">
        <h2 className="tjc-head">
          <span className="sticker">⭐</span>
          Transport de Jeux<br />Gonflables Commerciaux
        </h2>

        <div className="tjc-illu" aria-hidden>
          <img src={castleImage} alt="" className="castle" />
          <img src={sedanImage} alt="" className="car" />
          <span className="shine" />
        </div>

        <ul className="tjc-list"  >
          <li className="pill" >
            <span className="badge ok">✓</span>
            <img src={suvImage} alt="SUV" className="icon" />
            <span className="label">SUV</span>
          </li>
          <li className="pill">
            <span className="badge ok">✓</span>
            <img src={minivanImage} alt="Minifourgonnette" className="icon" />
            <span className="label">Minifourgonnette</span>
          </li>
          <li className="pill">
            <span className="badge ok">✓</span>
            <img src={hatchbackImage} alt="Hatchback" className="icon" />
            <span className="label">Hatchback</span>
          </li>
          <li className="pill">
            <span className="badge no">✗</span>
            <img src={sedanImage} alt="Berline" className="icon" />
            <span className="label">Coffre de berline trop petit</span>
          </li>
          <li className="pill">
            <span className="badge ok">✓</span>
            <img src={trailerImage} alt="Remorque" className="icon" />
            <span className="label">Remorque</span>
          </li>
        </ul>
      </article>

      {/* --------- Carte 2 --------- */}
      <article className="tjc-card" role="group" aria-label="Transport requis résidentiel">
        <h2 className="tjc-head">
          <span className="sticker">🎈</span>
          Transport Requis – Jeux<br />Résidentiels et Équipements
        </h2>

        <div className="tjc-illu" aria-hidden>
          <img src={castleImage} alt="" className="castle" />
          <img src={sedanImage} alt="" className="car" />
          <span className="shine" />
        </div>

        <ul className="tjc-list">
          <li className="pill lite"><span className="dot" />Jeux gonflables résidentiels</li>
          <li className="pill lite"><span className="dot" />Machine à barbe à papa</li>
          <li className="pill lite"><span className="dot" />Machine à snow cones</li>
          <li className="pill lite"><span className="dot" />Machine à mousse</li>
          <li className="pill lite"><span className="dot" />Jeu « Tombe à l’eau »</li>
          <li className="pill lite"><span className="dot" />Mascotte</li>
          <li className="pill">
            <span className="badge ok">✓</span>
            <span className="label">Espace ≈ 1 valise auto standard</span>
          </li>
        </ul>
      </article>

      {/* ========= CSS ========= */}
      <style>{`
@import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;700&display=swap');
:root{
  --ink:#0b1220; --muted:#5b667a;
  --p1:#bfe9ff; --p2:#c9f5cf; --p3:#ffe3bf; --p4:#ffd0ea;
  --cta:#1aa9ce; --cta2:#ff7ac7;
  --radius:22px;
  --lift:-12px;              /* ← élévation des cartes (desktop) */
}
*{ box-sizing:border-box }
html,body{ height:100% }
body{ margin:0; font-family: Fredoka, system-ui, -apple-system, Segoe UI, Roboto, sans-serif; color:var(--ink) }

/* === Grille 2 colonnes avec cartes de HAUTEUR ÉGALE === */
.tjc-pro{
  position:relative; min-height:100vh; display:grid;
  grid-template-columns: repeat(2, minmax(0,1fr));
  gap: clamp(20px, 2.8vw, 34px);
  padding: clamp(20px, 4vw, 52px);
  align-items: stretch;
  grid-auto-rows: 1fr;
  overflow:hidden;
}

/* Fond “wow” */
.tjc-bg{
  position:absolute; inset:-12% -12% -12% -12%; z-index:-3;
  background: linear-gradient(270deg, var(--p1), var(--p2), var(--p3), var(--p4), var(--p1));
  background-size: 800% 800%;
  animation:bgFlow 16s ease-in-out infinite; filter:saturate(1.06);
}
@keyframes bgFlow{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
.tjc-bokeh{
  position:absolute; inset:0; z-index:-2; pointer-events:none;
  background:
    radial-gradient(40vw 40vw at 12% 18%, rgba(255,255,255,.55), transparent 60%),
    radial-gradient(36vw 36vw at 85% 32%, rgba(255,255,255,.45), transparent 60%),
    radial-gradient(30vw 30vw at 50% 85%, rgba(255,255,255,.40), transparent 60%);
  filter: blur(10px);
  animation:floatSoft 10s ease-in-out infinite alternate;
}
@keyframes floatSoft{from{transform:translateY(-8px)}to{transform:translateY(8px)}}

/* Carte : structure flex + LIFT appliqué */
.tjc-card{
  position:relative; border-radius: calc(var(--radius) + 10px);
  padding: clamp(18px, 3.2vw, 28px);
  background:
    linear-gradient(180deg, rgba(255,255,255,.94), rgba(255,255,255,.80)) padding-box,
    conic-gradient(from var(--angle), #76d7ff, #ffd0ea, #c9f5cf, #ffe3bf, #76d7ff) border-box;
  border: 3px solid transparent;
  box-shadow: 0 26px 70px rgba(0,0,0,.18), 0 10px 26px rgba(0,0,0,.08);
  backdrop-filter: blur(8px) saturate(1.08);
  --angle: 0deg;
  animation: spin 10s linear infinite;

  height:100%;
  display:flex;
  flex-direction:column;
  justify-content:flex-start;

  transform: translateY(var(--lift)) translateZ(0); /* ← monte le cadre */
  transition: transform .2s ease;
}
@keyframes spin{ to{ --angle: 360deg } }
.tjc-card:hover{ transform: translateY(calc(var(--lift) - 3px)) translateZ(0) }

/* Titre glossy + sticker */
.tjc-head{
  margin:0 0 12px; font-weight:800; line-height:1.1;
  font-size: clamp(22px, 2.5vw, 34px);
  display:inline-flex; align-items:center; gap:10px; flex-wrap:wrap;
  padding:.35em .9em; border-radius:999px;
  background: linear-gradient(180deg, rgba(255,255,255,.96), rgba(255,255,255,.72));
  box-shadow: 0 14px 34px rgba(0,0,0,.12);
}
.sticker{
  display:inline-grid; place-items:center;
  width:28px; height:28px; border-radius:50%;
  background: radial-gradient(circle at 30% 30%, #fff, #ffd9f1);
  box-shadow: 0 6px 12px rgba(0,0,0,.15);
}

/* Illustration : hauteur FIXE pour uniformiser */
.tjc-illu{
  position:relative;
  flex: 0 0 clamp(210px, 24vw, 300px); /* taille visuelle un peu plus grande */
  margin: 10px 0 18px; border-radius: var(--radius);
  overflow:hidden; background: #fff;
}
.tjc-illu .castle, .tjc-illu .car{
  position:absolute; object-fit:contain; max-height:120%;
  transform: translateZ(0) scale(1.02);
  transition: transform 1.2s ease; filter:saturate(1.05) contrast(1.02);
}
.tjc-illu .castle{ left:6%; bottom:-6%; width:48% }
.tjc-illu .car{ right:0; bottom:-12%; width:58% }
.tjc-illu .shine{
  position:absolute; inset:0; pointer-events:none;
  background:linear-gradient(120deg, rgba(255,255,255,0) 40%, rgba(255,255,255,.35) 55%, rgba(255,255,255,0) 70%);
  transform: translateX(-60%) skewX(-18deg);
  animation: sheen 5.2s ease-in-out infinite;
}
@keyframes sheen{
  0%,40%{ transform: translateX(-60%) skewX(-18deg) }
  65%   { transform: translateX(120%) skewX(-18deg) }
  100%  { transform: translateX(120%) skewX(-18deg) }
}
.tjc-card:hover .castle{ transform: translateZ(0) scale(1.08) translateY(-4px) }
.tjc-card:hover .car{ transform: translateZ(0) scale(1.1) translateY(-6px) }

/* Liste en pilules */
.tjc-list{
  list-style:none; padding:0; margin:0;
  display:grid; gap:12px;
  grid-template-columns: repeat(2, minmax(0,1fr));
  margin-top: clamp(8px, 1.4vw, 14px);
}
.pill{
  display:flex; align-items:center; gap:10px;
  padding: 12px 14px; border-radius:999px;
  background: linear-gradient(180deg, rgba(255,255,255,.96), rgba(255,255,255,.84));
  box-shadow: 0 12px 26px rgba(0,0,0,.10);
  transition: transform .15s ease, filter .15s ease;
}
.pill:hover{ transform: translateY(-2px); filter:saturate(1.06) }
.pill.lite{ background: linear-gradient(180deg, rgba(255,255,255,.92), rgba(255,255,255,.72)) }

.icon{
  width:36px; height:36px; object-fit:cover; border-radius:10px; background:#fff;
  box-shadow: 0 6px 14px rgba(0,0,0,.18);
}
.label{ font-weight:800; letter-spacing:.2px }

/* Badges ✓ ✗ */
.badge{
  display:inline-grid; place-items:center;
  width:24px; height:24px; border-radius:999px; color:#fff; font-weight:900; flex:0 0 auto;
  box-shadow: 0 10px 18px rgba(0,0,0,.18);
  animation: pulse 2.4s ease-in-out infinite;
}
.badge.ok{ background: linear-gradient(180deg, #19c78f, #0fa972) }
.badge.no{ background: linear-gradient(180deg, #ff6a83, #e13b60) }
@keyframes pulse{ 0%,100%{ transform: scale(1) } 50%{ transform: scale(1.08) } }

/* petites puces */
.dot{
  width:10px; height:10px; border-radius:50%;
  background: linear-gradient(90deg, var(--cta), var(--cta2));
  margin-right:10px; display:inline-block; flex:0 0 auto;
}

/* Accessibilité */
@media (prefers-reduced-motion: reduce){
  .tjc-bg,.tjc-bokeh,.tjc-card,.shine,.badge{ animation:none }
}

/* Mobile : pas de lift pour éviter le chevauchement */
@media (max-width:1000px){
  :root{ --lift:0px; }
  .tjc-pro{ grid-template-columns:1fr; grid-auto-rows:auto; }
  .tjc-card{ height:auto }
  .tjc-list{ grid-template-columns:1fr }
}
      `}</style>
    </section>
  );
};

export default TransportJeuxCommerciaux;
