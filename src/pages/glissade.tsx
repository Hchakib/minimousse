"use client";

import React, { useMemo, useState, useEffect } from "react";

type Item = {
  img: string;
  title: string;
  subtitle: string;
  desc: string; // ex: "40 $/jour ... • 55 $/... • Option mousse +125 $ • ..."
  tag?: "Wow" | "Cute" | "Fantastique" | "Populaire";
};

const DATA: Item[] = [
  {
    img: "/images/gli1.png",
    title: "Mega Slide – pour tous !",
    subtitle: "30 pieds • tous âges",
    desc:
      "40 $/jour en semaine • 55 $/jour fin de semaine • Option mousse +125 $ • Se transporte dans une valise de voiture • Besoin: prise électrique + boyau d’arrosage",
    tag: "Populaire",
  },
  {
    img: "/images/eau.png",
    title: "PLOUF-PARTY",
    subtitle: "30 pieds • le jeu parfait pour se rafraîchir",
    desc:
      "40 $/jour en semaine • 55 $/jour fin de semaine • Option mousse +125 $ • Se transporte dans une valise de voiture • Besoin: prise électrique + boyau d’arrosage",
    tag: "Wow",
  },
  {
    img: "/images/gli3.png",
    title: "Glissade d’eau (30 pi)",
    subtitle: "30 pieds • tous âges",
    desc:
      "40 $/jour en semaine • 55 $/jour fin de semaine • Option mousse +125 $ • Se transporte dans une valise de voiture • Besoin: prise électrique + boyau d’arrosage",
    tag: "Fantastique",
  },
];

export default function ShowcaseRibbon(): JSX.Element {
  const [open, setOpen] = useState<Item | null>(null);
  const lane = useMemo(() => [...DATA, ...DATA], []);

  // ESC pour fermer
  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  return (
    <section className="sr-wrap">
      <style>{`
        :root{ --ink:#101225; --muted:#6b7280; --p1:#7ed5fb; --p2:#72d7b2; --p3:#e7a5f5; --speed:28s; }
        .sr-wrap{
          position:relative;
          padding:clamp(34px,5vw,70px) 0 clamp(40px,6vw,90px);
          background:
            radial-gradient(60% 52% at 8% 10%, #fff 0%, #fff 60%),
            radial-gradient(60% 52% at 92% 18%, #e0f4ff 0%, #fff 60%),
            linear-gradient(180deg,#f8f7ff 0%, #fff 100%);
          overflow:hidden;
        }
        .sr-container{ width:min(1100px,92vw); margin-inline:auto; padding-inline:12px; }
        .sr-header{ text-align:center; margin-bottom:clamp(18px,3.6vw,34px); }
        .sr-title{
          margin:0; font-weight:900; letter-spacing:-.02em; font-size:clamp(30px,6vw,60px);
          background:linear-gradient(90deg,var(--p1),var(--p2),var(--p3));
          -webkit-background-clip:text; -webkit-text-fill-color:transparent;
        }
        .sr-sub{ margin:.4rem 0 0; color:#6b7280; font-size:clamp(14px,2.2vw,18px); }

        .bleed{ position:relative; width:100vw; left:50%; right:50%; margin-left:-50vw; margin-right:-50vw; }
        .lane{ --h:clamp(170px,26vmin,240px); --w:clamp(320px,40vmin,520px); position:relative; height:var(--h); }
        .track{
          position:absolute; inset:0; display:flex; gap:clamp(16px,2.2vw,26px);
          will-change:transform; animation:slide var(--speed) linear infinite; padding-inline:14px;
        }
        @keyframes slide{ from{transform:translateX(0);} to{transform:translateX(-50%);} }
        .lane:hover .track{ animation-play-state:paused; }

        .tile{
          position:relative; width:var(--w); height:100%; border-radius:22px; overflow:hidden; background:#fff;
          box-shadow:0 16px 38px rgba(2,6,23,.14); isolation:isolate; cursor:pointer; flex:0 0 auto;
        }
        .tile-img{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; transition:transform .5s ease; }
        .tile:hover .tile-img{ transform:scale(1.08); }
        .tile-overlay{ position:absolute; inset:0; background:linear-gradient(to top, rgba(10,15,25,.85) 0%, rgba(10,15,25,.35) 55%, transparent 85%); opacity:0; transition:opacity .35s ease; }
        .tile:hover .tile-overlay{ opacity:1; }
        .tile-body{ position:absolute; left:0; right:0; bottom:0; padding:16px 16px 18px; color:#fff; }
        .tile h3{ margin:0; font-weight:900; font-size:clamp(18px,2.1vw,24px); }
        .tile-sub, .tile-desc{ display:none; }

        .tag{
          position:absolute; top:10px; left:10px; padding:6px 10px; border-radius:999px; color:#fff; font-weight:800; font-size:12px;
          background:linear-gradient(135deg,#60a5fa,#f472b6); box-shadow:0 10px 20px rgba(96,165,250,.35); z-index:2;
        }

        /* ===== Modale COMPACTE ===== */
          .modal-backdrop {
       margin-top: 40px;
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  overflow-y: auto;
  padding: 40px 16px;
    margin-bottom: -540px;
}

/* --- centrer visuellement même si transform sur un parent --- */
.modal {

  margin-bottom: -40px;
  width: min(92vw, 780px);
  max-height: 90vh;
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.28);
  animation: pop 0.25s ease;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  /* ✅ Ajustement vertical visuel */
  position: relative;
  top: 50%;
  transform: translateY(-50%);
  margin: auto;
}

        @keyframes pop{ from{ transform:scale(.96); opacity:0 } to{ transform:scale(1); opacity:1 } }

        .modalHead{ padding:16px 18px; border-bottom:1px solid #e5e7eb; }
        .modalTitle{ margin:0; font-size:clamp(20px,2.6vw,24px); font-weight:900; color:#0f172a; }
        .modalSub{ margin:6px 0 0; color:#475569; font-size:16px; }

        .modalBody{
          padding:16px 18px 18px;
          overflow:auto; /* scroll interne si le contenu dépasse */
        }
        .modalImg{
          width:100%;
          height:clamp(180px, 40vh, 320px); /* image moins haute mais bien visible */
          object-fit:cover;
          border-radius:12px;
        }

        /* Liste en puces lisible */
        .bullet{ margin:14px 0 0; padding-left:0; list-style:none; font-size:18px; color:#0f172a; }
        .bullet li{ display:flex; gap:10px; align-items:flex-start; margin:8px 0; }
        .icon{ font-size:18px; line-height:1; margin-top:2px; }

        .modalActions{
          margin-top:16px; display:flex; gap:12px; justify-content:flex-end; flex-wrap:wrap;
        }
        .btn{ padding:9px 14px; border-radius:10px; font-weight:700; cursor:pointer; border:1px solid #e5e7eb; background:#fff; }
        .btn.dark{ background:#0ea5e9; color:#fff; border-color:transparent; }

        @media (max-width: 480px){
          .modal{ width:94vw; }
          .modalImg{ height:200px; }
          .bullet{ font-size:16px; }
        }
      `}</style>

      <div className="sr-container">
        <header className="sr-header">
          <h2 className="sr-title">Nos jeux gonflables</h2>
          <p className="sr-sub" style={{
                color: "#0b1220",
                fontWeight: 900,
                fontSize: "clamp(18px,2.8vw,22px)",
                lineHeight: 1.25,
              }}>Clique sur une image pour plus d'informations ✨</p>
        </header>
      </div>

      <div className="bleed">
        <div className="lane">
          <div className="track" style={{ width: "200%" }}>
            {lane.map((it, i) => (
              <article
                className="tile"
                key={`mono-${i}`}
                onClick={() => setOpen(it)}
                role="button"
                aria-label={it.title}
                tabIndex={0}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setOpen(it)}
              >
                {it.tag && <span className="tag">{it.tag}</span>}
                <img className="tile-img" src={it.img} alt={it.title} />
                <div className="tile-overlay" />
                <div className="tile-body">
                  <h3>{it.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(null)} aria-modal="true" role="dialog">
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modalHead">
              <h3 className="modalTitle">{open.title}</h3>
              <p className="modalSub">{open.subtitle}</p>
            </div>
            <div className="modalBody">
              <img className="modalImg" src={open.img} alt={open.title} />

              {/* desc → puces (séparateur "•") */}
              <ul className="bullet">
                {open.desc
                  .split("•")
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .map((line, idx) => (
                    <li key={idx}>
                      <span className="icon">•</span>
                      <span>{line}</span>
                    </li>
                  ))}
              </ul>

              <div className="modalActions">
                <button className="btn" onClick={() => setOpen(null)}>Fermer (Esc)</button>
                <button className="btn dark">Je veux ce jeu</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
