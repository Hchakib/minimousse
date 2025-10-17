"use client";

import React, { useMemo, useState, useEffect, useCallback } from "react";

type Item = {
  img: string;
  title: string;
  subtitle?: string;
  dims: string;
  ages: string;
  priceDay?: string;
  priceWknd?: string;
  water?: "Oui" | "Non" | "Optionnel";
  transport?: string;
  notes?: string[];
  tag?: "Wow" | "Cute" | "Fantastique" | "Populaire";
};

const DATA: Item[] = [
  {
    img: "/images/res1.png",
    title: "Henri le p’tit singe",
    dims: "12x10x8",
    ages: "1–8 ans",
    priceDay: "100$/jour tx inc",
    priceWknd: "125$/fds complète",
    water: "Optionnel",
    transport: "Valise de voiture",
    notes: ["Jeu intérieur/extérieur"],
    tag: "Populaire",
  },
  {
    img: "/images/res2.png",
    title: "Château de princesse",
    dims: "13x13x10",
    ages: "1–8 ans",
    priceWknd: "140$/fds complète + tx",
    water: "Non",
    transport: "Valise de voiture",
    tag: "Wow",
  },
  {
    img: "/images/res3.png",
    title: "Léo l’extraterrestre",
    dims: "12x10x8",
    ages: "1–8 ans",
    priceDay: "100$/jour tx inc",
    priceWknd: "125$/fds complète",
    water: "Optionnel",
    transport: "Valise de voiture",
    notes: ["Jeu intérieur/extérieur"],
    tag: "Fantastique",
  },
  {
    img: "/images/res4.png",
    title: "Marina la Licorne",
    dims: "12x10x8",
    ages: "1–8 ans",
    priceDay: "100$/jour tx inc",
    priceWknd: "125$/fds complète",
    water: "Optionnel",
    transport: "Valise de voiture",
    notes: ["Jeu intérieur/extérieur"],
    tag: "Wow",
  },
];

export default function ShowcaseRibbon(): JSX.Element {
  const [open, setOpen] = useState<Item | null>(null);
  const lane = useMemo(() => [...DATA, ...DATA], []);
  const onKeyTile = useCallback((e: React.KeyboardEvent, it: Item) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen(it);
    }
  }, []);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  return (
    <section className="sr-wrap">
      <style>{`
        :root{
          --ink:#101225; --muted:#6b7280;
          --p1:#7ed5fb; --p2:#72d7b2; --p3:#e7a5f5;
          --speed:28s;
        }
        .sr-wrap{
          position:relative;
          padding:clamp(34px,5vw,70px) 0 clamp(40px,6vw,90px);
          background:
            radial-gradient(60% 52% at 8% 10%, #fff 0%, #fff 60%),
            radial-gradient(60% 52% at 92% 18%, #e0f4ff 0%, #fff 60%),
            linear-gradient(180deg,#f8f7ff 0%, #fff 100%);
          overflow:hidden;
        }
        .sr-container{ width:min(1100px,92vw); margin-inline:auto; padding-inline:12px;}
        .sr-header{text-align:center; margin-bottom:clamp(16px,3.2vw,28px);}
        .sr-title{
          margin:0; font-weight:900; letter-spacing:-.02em;
          font-size:clamp(28px,5.4vw,52px);
          background:linear-gradient(90deg,var(--p1),var(--p2),var(--p3));
          -webkit-background-clip:text; -webkit-text-fill-color:transparent;
        }
        .sr-sub{margin:.35rem 0 0; color:#0b1220; font-weight:800; font-size:clamp(15px,2.4vw,19px); line-height:1.25;}

        .bleed{ position:relative; width:100vw; left:50%; margin-left:-50vw; }

        .lane{ --h:clamp(170px,26vmin,240px); --w:clamp(320px,40vmin,520px); position:relative; height:var(--h); }
        .track{
          position:absolute; inset:0; display:flex; gap:clamp(14px,2vw,24px);
          will-change:transform; animation:slide var(--speed) linear infinite; padding-inline:14px;
        }
        @keyframes slide{ from{transform:translateX(0);} to{transform:translateX(-50%);} }
        .lane:hover .track{ animation-play-state:paused; }

        .tile{
          position:relative; width:var(--w); height:100%; border-radius:20px; overflow:hidden; background:#fff;
          box-shadow:0 14px 32px rgba(2,6,23,.14); isolation:isolate; cursor:pointer; transform:translateZ(0); flex:0 0 auto;
        }
        .tile-img{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; transition:transform .5s ease; }
        .tile:hover .tile-img{ transform:scale(1.06); }
        .tile-overlay{ position:absolute; inset:0; background:linear-gradient(to top, rgba(10,15,25,.82) 0%, rgba(10,15,25,.32) 55%, transparent 85%); opacity:0; transition:opacity .35s ease;}
        .tile:hover .tile-overlay{ opacity:1; }
        .tile-body{ position:absolute; left:0; right:0; bottom:0; padding:14px 14px 16px; color:#fff;
          transform:translateY(6px); transition:transform .35s ease; display:flex; align-items:flex-end; }
        .tile:hover .tile-body{ transform:translateY(0); }
        .tile h3{ margin:0; font-weight:900; font-size:clamp(17px,2vw,22px); }
        .tag{
          position:absolute; top:10px; left:10px; padding:6px 10px; border-radius:999px; color:#fff; font-weight:800; font-size:12px;
          background:linear-gradient(135deg,#60a5fa,#f472b6); box-shadow:0 10px 20px rgba(96,165,250,.35); z-index:2;
        }

        /* ==== Modale compacte et non envahissante ==== */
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

        .modalBody{
          padding:16px 18px 18px;
          overflow:auto;                      /* ⬅️ scroll interne si le contenu dépasse */
        }
        .modalImg{
          width:100%;
          height:clamp(180px, 40vh, 320px);    /* ⬅️ image moins haute et responsive */
          object-fit:cover;
          border-radius:12px;
        }

        /* Liste lisible en 2 colonnes (compact) */
        .specs{
          display:grid; grid-template-columns: repeat(auto-fit, minmax(210px,1fr));
          gap:12px 18px; margin-top:14px; font-size:16px; color:#0f172a;
        }
        .spec{ display:flex; gap:10px; align-items:flex-start; line-height:1.25; }
        .spec b{ display:block; font-weight:800; }
        .icon{ font-size:19px; line-height:1; margin-top:2px; }

        .modalActions{
          margin-top:14px; display:flex; gap:10px; justify-content:flex-end; flex-wrap:wrap;
        }
        .btn{ padding:9px 14px; border-radius:10px; font-weight:700; cursor:pointer; border:1px solid #e5e7eb; background:#fff; }
        .btn.dark{ background:#0ea5e9; color:#fff; border-color:transparent; }

        /* Petits écrans: encore plus compact */
        @media (max-width: 480px){
          .modal{ width:94vw; }
          .modalImg{ height: 200px; }
          .specs{ font-size:15px; gap:10px 14px; }
        }
      `}</style>

      <div className="sr-container">
        <header className="sr-header">
          <h2 className="sr-title">Nos jeux gonflables</h2>
          <p className="sr-sub">Clique sur une image pour plus d'informations ✨</p>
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
                onKeyDown={(e) => onKeyTile(e, it)}
                role="button"
                tabIndex={0}
                aria-label={`Voir ${it.title}`}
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
        <div
          className="modal-backdrop"
          onClick={() => setOpen(null)}
          aria-modal="true"
          role="dialog"
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modalHead">
              <h3 className="modalTitle">{open.title}</h3>
            </div>
            <div className="modalBody">
              <img className="modalImg" src={open.img} alt={open.title} />

              {/* INFOS LISIBLES */}
              <div className="specs">
                <div className="spec">
                  <span className="icon">📐</span>
                  <span>
                    <b>Dimensions</b>
                    <br />
                    {open.dims}
                  </span>
                </div>
                <div className="spec">
                  <span className="icon">🎂</span>
                  <span>
                    <b>Âges</b>
                    <br />
                    {open.ages}
                  </span>
                </div>
                {open.priceDay && (
                  <div className="spec">
                    <span className="icon">💵</span>
                    <span>
                      <b>Prix (jour)</b>
                      <br />
                      {open.priceDay}
                    </span>
                  </div>
                )}
                {open.priceWknd && (
                  <div className="spec">
                    <span className="icon">🗓️</span>
                    <span>
                      <b>Prix (week-end)</b>
                      <br />
                      {open.priceWknd}
                    </span>
                  </div>
                )}
                {open.water && (
                  <div className="spec">
                    <span className="icon">💧</span>
                    <span>
                      <b>Eau</b>
                      <br />
                      {open.water}
                    </span>
                  </div>
                )}
                {open.transport && (
                  <div className="spec">
                    <span className="icon">🚗</span>
                    <span>
                      <b>Transport</b>
                      <br />
                      {open.transport}
                    </span>
                  </div>
                )}
                {!!open.notes?.length && (
                  <div className="spec" style={{ gridColumn: "1 / -1" }}>
                    <span className="icon">📝</span>
                    <span>
                      <b>Notes</b>
                      <br />
                      {open.notes.map((n, idx) => (
                        <span key={idx}>
                          • {n}
                          {idx < open.notes!.length - 1 ? <><br /></> : null}
                        </span>
                      ))}
                    </span>
                  </div>
                )}
              </div>

              <div className="modalActions">
                <button className="btn" onClick={() => setOpen(null)}>
                  Fermer (Esc)
                </button>
                <button className="btn dark">Je veux ce jeu</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
