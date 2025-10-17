"use client";

import React, { useMemo, useState, useEffect } from "react";

type Item = {
  img: string;
  title: string;
  subtitle: string;
  desc: string;
  tag?: "Wow" | "Cute" | "Fantastique" | "Populaire";
};

const DATA: Item[] = [
  {
    img: "/images/pro1.png",
    title: "Hop en voiture",
    subtitle: "1–14 ans • 6–8 enfants",
    desc:
      "Jeux 100% PVC • Dimensions: 15×15×10.5 • Âges: 1–14 ans • Prix (jour): 150$/jour tx inc • Prix (week-end): 175$/fds complète tx inc • Transport: van/camion/remorque",
    tag: "Populaire",
  },
  {
    img: "/images/pro2.png",
    title: "Spiderman",
    subtitle: "1–14 ans • 6–8 enfants",
    desc:
      "Jeux 100% PVC • Dimensions: 16×16×14 • Âges: 1–14 ans • Prix (jour): 170$/jour tx inc • Prix (week-end): 195$/fds complète tx inc • Transport: van/camion/remorque",
    tag: "Fantastique",
  },
  {
    img: "/images/pro3.png",
    title: "Stitch — parcours à obstacles",
    subtitle: "1–14 ans • 6–8 enfants",
    desc:
      "Jeux 100% PVC • Dimensions: 19×10×10 • Âges: 1–14 ans • Prix (jour): 140$/jour tx inc • Prix (week-end): 165$/fds complète tx inc • Transport: van/camion/remorque",
    tag: "Wow",
  },
  {
    img: "/images/pro4.png",
    title: "Bluey — parcours à obstacles",
    subtitle: "1–14 ans • 6–8 enfants",
    desc:
      "Jeux 100% PVC • Dimensions: 19×10×10 • Âges: 1–14 ans • Prix (jour): 140$/jour tx inc • Prix (week-end): 165$/fds complète tx inc • Transport: van/camion/remorque",
    tag: "Cute",
  },
];

export default function ShowcaseRibbon(): JSX.Element {
  const [open, setOpen] = useState<Item | null>(null);
  const lane = useMemo(() => [...DATA, ...DATA], []);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  function parseSpecs(it: Item) {
    const specs: {
      dimensions?: string;
      ages?: string;
      priceDay?: string;
      priceWknd?: string;
      water?: string;
      capacity?: string;
      weight?: string;
      transport?: string;
      notes: string[];
    } = { notes: [] };

    const add = (k: keyof typeof specs, v?: string) => {
      if (!v || k === "notes") return;
      // @ts-ignore
      if (!specs[k]) specs[k] = v.trim();
    };

    it.subtitle.split("•").map(s => s.trim()).forEach(p => {
      if (/\bans\b/i.test(p)) add("ages", p);
      if (/\benfant/i.test(p)) add("capacity", p);
      if (/\d+\s?[x×]\s?\d+\s?[x×]\s?\d+/i.test(p)) add("dimensions", p);
    });

    it.desc.split("•").map(s => s.trim()).forEach(p => {
      if (/^Dimensions?/i.test(p)) add("dimensions", p.replace(/^Dimensions?\s*:\s*/i, ""));
      else if (/^Âges?/i.test(p)) add("ages", p.replace(/^Âges?\s*:\s*/i, ""));
      else if (/Prix.*jour|\/jour/i.test(p)) add("priceDay", p);
      else if (/Prix.*(week|fds)|week-?end|fds/i.test(p)) add("priceWknd", p);
      else if (/Capacit|enfant/i.test(p)) add("capacity", p.replace(/^Capacit[ée]\s*:\s*/i, ""));
      else if (/Poids\s*max/i.test(p)) add("weight", p.replace(/^Poids\s*max\s*:\s*/i, ""));
      else if (/Transport/i.test(p)) add("transport", p.replace(/^Transport\s*:\s*/i, ""));
      else if (/eau|mousse|arrosage/i.test(p)) add("water", p);
      else if (p) specs.notes.push(p);
    });

    return specs;
  }

  return (
    <section className="sr-wrap">
      <style>{`
        :root{ --ink:#101225; --p1:#7ed5fb; --p2:#72d7b2; --p3:#e7a5f5; --speed:28s; }
        .sr-wrap{ position:relative; padding:clamp(34px,5vw,70px) 0 clamp(40px,6vw,90px);
          background: radial-gradient(60% 52% at 8% 10%, #fff 0%, #fff 60%),
                      radial-gradient(60% 52% at 92% 18%, #e0f4ff 0%, #fff 60%),
                      linear-gradient(180deg,#f8f7ff 0%, #fff 100%); overflow:hidden; }
        .sr-container{ width:min(1100px,92vw); margin-inline:auto; padding-inline:12px; }
        .sr-header{ text-align:center; margin-bottom:clamp(16px,3vw,28px); }
        .sr-title{ margin:0; font-weight:900; font-size:clamp(28px,6vw,54px);
          background:linear-gradient(90deg,var(--p1),var(--p2),var(--p3)); -webkit-background-clip:text; -webkit-text-fill-color:transparent; }
        .sr-sub{ margin:.4rem 0 0; color:#0b1220; font-weight:800; font-size:clamp(15px,2.6vw,20px); line-height:1.25; }

        .bleed{ position:relative; width:100vw; left:50%; margin-left:-50vw; }
        .lane{ --h:clamp(170px,26vmin,240px); --w:clamp(320px,40vmin,520px); position:relative; height:var(--h); }
        .track{ position:absolute; inset:0; display:flex; gap:clamp(14px,2vw,24px); will-change:transform; animation:slide var(--speed) linear infinite; padding-inline:14px; }
        @keyframes slide{ from{transform:translateX(0);} to{transform:translateX(-50%);} }
        .lane:hover .track{ animation-play-state:paused; }

        .tile{ position:relative; width:var(--w); height:100%; border-radius:20px; overflow:hidden; background:#fff;
          box-shadow:0 14px 32px rgba(2,6,23,.14); cursor:pointer; flex:0 0 auto; }
        .tile-img{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; transition:transform .5s ease; }
        .tile:hover .tile-img{ transform:scale(1.06); }
        .tile-overlay{ position:absolute; inset:0; background:linear-gradient(to top, rgba(10,15,25,.82), rgba(10,15,25,.32) 55%, transparent 85%); opacity:0; transition:opacity .35s ease; }
        .tile:hover .tile-overlay{ opacity:1; }
        .tile-body{ position:absolute; left:0; right:0; bottom:0; padding:14px; color:#fff; }
        .tile h3{ margin:0; font-weight:900; font-size:clamp(17px,2vw,22px); }

        .tag{ position:absolute; top:10px; left:10px; padding:6px 10px; border-radius:999px; color:#fff; font-weight:800; font-size:12px;
          background:linear-gradient(135deg,#60a5fa,#f472b6); box-shadow:0 10px 20px rgba(96,165,250,.35); }

        /* --- Modale compacte --- */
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
        .modalBody{ padding:16px 18px 18px; overflow:auto; }
        .modalImg{ width:100%; height:clamp(180px,40vh,320px); object-fit:cover; border-radius:12px; }

        .specs{ display:grid; grid-template-columns: repeat(auto-fit, minmax(240px,1fr));
          gap:14px 22px; margin-top:14px; font-size:16px; color:#0f172a; }
        .spec{ display:flex; gap:10px; align-items:flex-start; }
        .spec b{ font-weight:800; }
        .icon{ font-size:19px; line-height:1; margin-top:2px; }

        .modalActions{ margin-top:14px; display:flex; gap:10px; justify-content:flex-end; flex-wrap:wrap; }
        .btn{ padding:9px 14px; border-radius:10px; font-weight:700; cursor:pointer; border:1px solid #e5e7eb; background:#fff; }
        .btn.dark{ background:#0ea5e9; color:#fff; border-color:transparent; }
      `}</style>

      <div className="sr-container">
        <header className="sr-header">
          <h2 className="sr-title">Jeux PRO (commerciaux)</h2>
          <p className="sr-sub">Clique sur une image pour plus d'informations ✨</p>
        </header>
      </div>

      <div className="bleed">
        <div className="lane">
          <div className="track" style={{ width: "200%" }}>
            {lane.map((it, i) => (
              <article
                className="tile"
                key={`pro-${i}`}
                onClick={() => setOpen(it)}
                role="button"
                tabIndex={0}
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

      {open && (() => {
        const s = parseSpecs(open);
        return (
          <div className="modal-backdrop" onClick={() => setOpen(null)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <div className="modalHead">
                <h3 className="modalTitle">{open.title}</h3>
              </div>

              <div className="modalBody">
                <img className="modalImg" src={open.img} alt={open.title} />

                <div className="specs">
                  {s.dimensions && <div className="spec"><span className="icon">📐</span><div><b>Dimensions</b><div>{s.dimensions}</div></div></div>}
                  {s.ages && <div className="spec"><span className="icon">🎂</span><div><b>Âges</b><div>{s.ages}</div></div></div>}
                  {s.priceDay && <div className="spec"><span className="icon">💵</span><div><b>Prix (jour)</b><div>{s.priceDay}</div></div></div>}
                  {s.priceWknd && <div className="spec"><span className="icon">📅</span><div><b>Prix (week-end)</b><div>{s.priceWknd}</div></div></div>}
                  {s.capacity && <div className="spec"><span className="icon">👧👦</span><div><b>Capacité</b><div>{s.capacity}</div></div></div>}
                  {s.weight && <div className="spec"><span className="icon">⚖️</span><div><b>Poids max</b><div>{s.weight}</div></div></div>}
                  {s.transport && <div className="spec"><span className="icon">🚚</span><div><b>Transport</b><div>{s.transport}</div></div></div>}
                  {s.water && <div className="spec"><span className="icon">💧</span><div><b>Eau</b><div>{s.water}</div></div></div>}
                </div>

                <div className="modalActions">
                  <button className="btn" onClick={() => setOpen(null)}>Fermer (Esc)</button>
                  <button className="btn dark">Je veux ce jeu</button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
}
