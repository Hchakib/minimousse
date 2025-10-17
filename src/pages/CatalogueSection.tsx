"use client";

// src/pages/JeuxGonflables.tsx
import React, {
  useState,
  useMemo,
  useCallback,
  lazy,
  Suspense,
  useRef,
} from "react";
import { motion } from "framer-motion";

// --- Lazy imports (ajuste les chemins si besoin) ---
const JeuxResidentiel = lazy(() => import("../pages/jeuxresidentiel"));
const Glissade = lazy(() => import("../pages/glissade"));
const CommerciauxEco = lazy(() => import("../pages/commerciaux-eco"));
const CommerciauxPro = lazy(() => import("../pages/commerciaux-pro"));

type Category = {
  id: "res" | "water" | "eco" | "pro";
  title: string;
  subtitle: string;
  img: string;
  accent: string;
  details: string[];
};

export default function JeuxGonflables() {
  const categories: Category[] = [
    {
      id: "res",
      title: "Jeux résidentiels",
      subtitle: "1–8 ans • usage familial",
      img: "/images/resi.png",
      accent: "#16a34a",
      details: [
        "Âges: 1–8 ans",
        "Usage: familial, intérieur/extérieur",
        "Poids max: 275 lb",
        "Transport: valise de voiture",
      ],
    },
    {
      id: "water",
      title: "Glissade d’eau",
      subtitle: "Pour tous les âges • éclaboussant",
      img: "/images/eau.png",
      accent: "#2563eb",
      details: [
        "Âges: 1–100 ans",
        "Longueur: 25–30 pieds",
        "Prix: 40$ (sem.) / 55$ (week-end)",
        "Transport:  voiture",
      ],
    },
    {
      id: "eco",
      title: "Commerciaux éco",
      subtitle: "1–14 ans • 6–8 enfants",
      img: "/images/eco1.png",
      accent: "#f011b4ff",
      details: [
        "Âges: 1–14 ans",
        "Capacité: 6–8 enfants",
        "Poids max: 550 lb",
        "Transport: van/camion/remorque",
      ],
    },
    {
      id: "pro",
      title: "Jeux commerciaux",
      subtitle: "1–14 ans • 6–8 enfants",
      img: "/images/commerciaux.png",
      accent: "#ef4444",
      details: [
        "Âges: 1–14 ans",
        "Capacité: 6–8 enfants",
        "Poids max: 550 lb",
         "Transport: van/camion/remorque",
      ],
    },
  ];

  const refletPalette = ["#22c55e", "#2563eb", "#ec4899", "#ef4444"];

  // quel détail afficher + ancre scroll
  const [activeDetail, setActiveDetail] = useState<Category["id"] | null>(null);
  const detailsRef = useRef<HTMLDivElement | null>(null);

  const handleReserve = useCallback((id: Category["id"]) => {
    setActiveDetail(id);
    requestAnimationFrame(() => {
      detailsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  return (
    <>
      <style>{styles}</style>

      <section className="jg-section theme-glass full-bleed">
        <SkyDecor />
        <div className="container">
          <header className="jg-header">
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ type: "spring", stiffness: 120, damping: 14 }}
              style={{ margin: "10px 12px 20px 0" }}
            >
              Nos jeux gonflables
            </motion.h2>

            <motion.p
              style={{
                color: "#0b1220",
                fontWeight: 900,
                fontSize: "clamp(18px,2.8vw,22px)",
                lineHeight: 1.25,
              }}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ delay: 0.05 }}
            >
              Touchez/ cliquez une carte pour voir les infos • Parfait pour fêtes, écoles et anniversaires ✨
            </motion.p>
          </header>

          <div className="jg-grid shift-left" aria-label="Grille des jeux gonflables">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 22, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.04, type: "spring", stiffness: 160, damping: 16 }}
              >
                <FlipCard
                  cat={cat}
                  idx={i}
                  reflet={refletPalette[i % 4]}
                  onReserve={() => handleReserve(cat.id)}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* zone d’insertion et ancre de scroll */}
      <div ref={detailsRef} />

      {activeDetail && (
        <Suspense fallback={<div style={{ padding: 24 }}>Chargement…</div>}>
          {activeDetail === "res" && <JeuxResidentiel />}
          {activeDetail === "water" && <Glissade />}
          {activeDetail === "eco" && <CommerciauxEco />}
          {activeDetail === "pro" && <CommerciauxPro />}
        </Suspense>
      )}
    </>
  );
}

/* ========================= Carte Flip ========================= */

function FlipCard({
  cat,
  idx,
  reflet,
  onReserve,
}: {
  cat: Category;
  idx: number;
  reflet: string;
  onReserve?: () => void;
}) {
  const [flipped, setFlipped] = useState(false);
  const toggle = useCallback(() => setFlipped((v) => !v), []);
  const onKey = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    },
    [toggle]
  );

  const emoji = useMemo(
    () =>
      ({
        "Âges": "🎂",
        "Usage": "🏡",
        "Poids": "⚖️",
        "Transport": "🚗",
        "Longueur": "📏",
        "Prix": "💸",
        "Option": "🫧",
        "Besoin": "🔌",
        "Capacité": "👧👦",
        "Matériau": "🧵",
        "Modules": "🧩",
      }) as Record<string, string>,
    []
  );

  const tagLabel = useMemo(
    () =>
      cat.id === "water"
        ? "Aquatique"
        : cat.id === "res"
        ? "Résidentiel"
        : cat.id === "eco"
        ? "Éco"
        : "Pro",
    [cat.id]
  );

  return (
    <article
      className="card-wrap"
      style={
        {
          ["--accent" as any]: cat.accent,
          ["--reflet" as any]: reflet,
          ["--index" as any]: idx,
        } as React.CSSProperties
      }
    >
      <i className="reflet-bg" aria-hidden />
      <div className="rainbow-ring" aria-hidden />
      <div className="soft-shadow" aria-hidden />

      <motion.div
        className="flip-card"
        onClick={toggle}
        role="button"
        tabIndex={0}
        onKeyDown={onKey}
        aria-pressed={flipped}
        aria-label={`${cat.title}: ${flipped ? "masquer" : "afficher"} les détails`}
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 250, damping: 18 }}
      >
        <motion.div
          className="flip-inner"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.55 }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Recto */}
          <div className="flip-face flip-front" style={{ backfaceVisibility: "hidden" }}>
            <div className="media">
              <img src={cat.img} alt={cat.title} loading="lazy" />
              <i className="confetti" aria-hidden />
              <span className="sticker">Nouveau!</span>
            </div>
            <div className="caption" data-tags={tagLabel}>
              <h3>{cat.title}</h3>
              <p>{cat.subtitle}</p>
              <span className="chip">Tap pour infos</span>
            </div>
          </div>

          {/* Verso */}
          <div
            className="flip-face flip-back"
            style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
          >
            <header className="back-head">
              <h3>{cat.title}</h3>
              <p>{cat.subtitle}</p>
            </header>

            <ul className="back-list" aria-label={`Détails pour ${cat.title}`}>
              {cat.details.map((d) => {
                const key = Object.keys(emoji).find((k) => d.startsWith(k)) || "";
                return (
                  <li key={d}>
                    <span className="li-ico" aria-hidden>
                      {emoji[key] ?? "⭐"}
                    </span>
                    {d}
                  </li>
                );
              })}
            </ul>

            {/* === UN SEUL BOUTON + 2 FLÈCHES QUI POINTENT DESSUS === */}
            <div className="cta-wrap">
              <span className="cta-arrow left" aria-hidden>
                ←
              </span>

              <button
                type="button"
                className="cta cta-pop cta-uni"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onReserve?.();
                }}
                aria-label="Voir plus de jeux"
              >
                Voir plus de jeux
                <i className="cta-ping" aria-hidden />
              </button>

              <span className="cta-arrow right" aria-hidden>
                →
              </span>
            </div>
          </div>
        </motion.div>

        <span className="ribbon">WOW!</span>
        <span className="sparkles" aria-hidden />
      </motion.div>
    </article>
  );
}

/* ========================= Décor de fond ========================= */

function SkyDecor() {
  return (
    <div className="decor" aria-hidden>
      <div className="cloud c1" />
      <div className="cloud c2" />
      <div className="cloud c3" />
      <div className="balloon b1" />
      <div className="balloon b2" />
      <div className="balloon b3" />
      <div className="stars" />
    </div>
  );
}

/* =============================== STYLES =============================== */

const styles = `
:root{
  --ink:#0f172a;
  --muted:#475569;
  --gap:18px;
  --shiftX: 26px;
}

@media (prefers-reduced-motion: reduce){
  *{ animation-duration:.001ms !important; animation-iteration-count:1 !important; transition-duration:.001ms !important; }
}

/* Section */
.jg-section{
  position:relative; padding:60px 0 90px; overflow:hidden;
  background:
    radial-gradient(90% 60% at 50% -10%, #eaf5ff 0%, #f7fbff 40%, #ffffff 70%),
    linear-gradient(180deg, #fff 0%, #fef7ff 100%);
}
.jg-section::before{
  content:""; position:absolute; inset:-10% -5% -25% -5%;
  background:
    radial-gradient(60% 40% at 20% 10%, rgba(122,167,255,.18), transparent 60%),
    radial-gradient(55% 45% at 85% 15%, rgba(255,122,182,.16), transparent 60%),
    radial-gradient(50% 35% at 50% 95%, rgba(255,211,110,.18), transparent 60%);
  filter: blur(20px) saturate(1.05); animation: aurora-pan 18s ease-in-out infinite alternate; z-index:0;
}
@keyframes aurora-pan{ 0%{ transform:translate3d(-2%,-1%,0) scale(1.02) } 100%{ transform:translate3d(2%,1%,0) scale(1.04) } }

.container{ width:min(1200px,92vw); margin:0 auto; position:relative; z-index:2; padding-inline: clamp(12px, 3vw, 28px); }
.full-bleed{ margin-left: calc(50% - 50vw); margin-right: calc(50% - 50vw); width:100vw; }

.jg-header h2{
  text-align:center; font-size:clamp(32px, 5vw, 56px); line-height:1.05; font-weight:900; letter-spacing:-.02em; margin:0 0 8px;
  background: linear-gradient(90deg,#ff7ab6,#7aa7ff,#7affc2,#ffd36e);
  -webkit-background-clip:text; background-clip:text; color:transparent;
  filter: drop-shadow(0 8px 22px rgba(125,155,255,.18));
}
.jg-header p{ text-align:center; color:var(--muted); margin:6px 0 28px; }

/* Grid */
.jg-grid{ display:grid; grid-template-columns: repeat(4, 1fr); gap: var(--gap); }
.shift-left{ transform: translateX(calc(var(--shiftX) * -1)); }
@media (max-width:1100px){ .jg-grid{ grid-template-columns: repeat(3,1fr); } }
@media (max-width:900px){ .jg-grid{ grid-template-columns: repeat(2,1fr); } :root{ --shiftX:14px; } }
@media (max-width:560px){ .jg-grid{ grid-template-columns:1fr; } :root{ --shiftX:8px; } }

/* Footer légende */
.jg-footer{
  display:flex; gap:14px; flex-wrap:wrap; justify-content:center;
  margin-top:26px; color:#334155; font-weight:600;
  transform: translateX(calc(var(--shiftX) * 0.25));
}

/* Carte */
.card-wrap{ position:relative; isolation:isolate; }

.reflet-bg{
  position:absolute; z-index:0; inset:-40px -28px -64px -28px; border-radius:32px; pointer-events:none;
  background:
    radial-gradient(80% 60% at 50% 0%, color-mix(in srgb, var(--reflet, #22c55e) 35%, transparent) 0%, transparent 65%),
    conic-gradient(from 200deg at 50% 110%, color-mix(in srgb, var(--reflet, #22c55e) 24%, transparent) 0 25%, transparent 25% 100%);
  filter: blur(28px) saturate(1.08); opacity:.85; animation: reflet-breathe 7s ease-in-out infinite;
}
@keyframes reflet-breathe{ 0%{transform:translateY(0) scale(1);opacity:.78;filter:blur(26px)} 50%{transform:translateY(-6px) scale(1.03);opacity:.92;filter:blur(30px)} 100%{transform:translateY(0) scale(1);opacity:.78;filter:blur(26px)} }

.rainbow-ring{ position:absolute; inset:-2px; border-radius:26px;
 background: conic-gradient(from 0deg,#ff7ab6,#fca5a5,#ffd36e,#a7f3d0,#7aa7ff,#c4b5fd,#ff7ab6)
 ; filter: blur(12px) saturate(1.2); opacity:.70; z-index:0; }
@keyframes spin{ to{ transform: rotate(360deg); } }

.soft-shadow{ content:""; position:absolute; inset:22px; border-radius:24px; background: radial-gradient(50% 60% at 50% 0%, rgba(125,155,255,.10), transparent 60%); z-index:0; }

.flip-card{
  position:relative; z-index:1; height:min(60vh, 430px); border-radius:24px;
  background: linear-gradient(180deg, rgba(255,255,255,.92), rgba(255,255,255,.82));
  box-shadow: 0 18px 40px rgba(20,35,90,.14); overflow:visible; perspective:1200px; backdrop-filter: blur(6px);
}
.flip-card::after{
  content:""; position:absolute; inset:0; border-radius:24px; pointer-events:none;
  background: linear-gradient(110deg, transparent 30%, rgba(255,255,255,.35) 45%, rgba(255,255,255,.06) 55%, transparent 70%);
  transform: translateX(-120%); transition: transform .7s cubic-bezier(.19,1,.22,1);
}
.flip-card:hover::after{ transform: translateX(120%); }
.flip-card:hover{ box-shadow: 0 24px 60px rgba(20,35,90,.18); transform: translateY(-2px); }
.flip-card:focus-visible{ box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 45%, #ffffff); }

.flip-inner{ position:relative; inset:0; width:100%; height:100%; transform-style: preserve-3d; border-radius:24px; }

.flip-face{ position:absolute; inset:0; border-radius:24px; overflow:hidden; }
.flip-front{ background: linear-gradient(180deg, rgba(255,255,255,1), rgba(255,255,255,.86)); }
.flip-back{
  display:flex; flex-direction:column; justify-content:center;
  background: linear-gradient(0deg, rgba(255,255,255,.40), rgba(255,255,255,0) 42%), var(--accent, #60a5fa);
  color:#fff; padding:24px;
}

/* image */
.media{ position:relative; width:100%; height:100%; background: radial-gradient(60% 60% at 50% 10%, #f6fbff 0%, #ffffff 55%) no-repeat; display:flex; align-items:center; justify-content:center; }
.media img{ width:100%; height:100%; object-fit:contain; transition: transform .35s cubic-bezier(.2,.8,.2,1); will-change: transform; }
.flip-card:hover .media img{ transform: scale(1.02); }

/* confettis subtils */
.confetti{
  position:absolute; inset:0; pointer-events:none;
  background:
    radial-gradient(circle at 10% 20%, rgba(255,255,255,.40) 0 2px, transparent 3px),
    radial-gradient(circle at 80% 30%, rgba(255,255,255,.35) 0 2px, transparent 3px),
    radial-gradient(circle at 40% 70%, rgba(255,255,255,.34) 0 2px, transparent 3px),
    radial-gradient(circle at 60% 40%, rgba(255,255,255,.30) 0 2px, transparent 3px);
  animation: confetti-fall 6s linear infinite; opacity:.55;
}
@keyframes confetti-fall{ 0%{ transform: translateY(-4%); } 100%{ transform: translateY(4%); } }

.sticker{ position:absolute; top:14px; left:14px; background:#fff; color:#0f172a; font-weight:900; font-size:12px; padding:6px 10px; border-radius:10px; transform: rotate(-6deg); box-shadow: 0 8px 18px rgba(0,0,0,.12); border:2px dashed rgba(0,0,0,.1); }

.caption{
  position:absolute; left:14px; right:14px; bottom:12px; padding:14px 16px; border-radius:16px; color:#0f172a;
  background: linear-gradient(0deg, rgba(255,255,255,.96), rgba(255,255,255,.70));
  border:1px solid rgba(14,30,64,.08); box-shadow: 0 10px 20px rgba(20,35,90,.10);
}
.caption h3{ margin:0; font-weight:900; font-size:clamp(17px,2.2vw,21px); }
.caption p{ margin:4px 0 0; opacity:.9; font-size:clamp(13px,2vw,14.5px); }
.chip{ display:inline-block; margin-top:10px; font-size:12px; padding:6px 10px; border-radius:999px; background:rgba(255,255,255,.85); border:1px solid rgba(14,30,64,.12); color:#0f172a; backdrop-filter: blur(4px); }
.caption::after{ content: attr(data-tags); float:right; font-weight:700; font-size:11px; margin-left:8px; padding:6px 10px; border-radius:999px; background: color-mix(in srgb, var(--accent) 12%, #fff); border:1px solid color-mix(in srgb, var(--accent) 20%, #0000); color:#0f172a; }

/* verso texte */
.back-head h3{ margin:0 0 6px; font-weight:900; font-size:22px; }
.back-head p{ margin:0 0 14px; opacity:.96; }

.back-list{ margin:0 0 16px 0; padding:0; list-style:none; }
.back-list li{
  display:flex; align-items:center; gap:10px; margin:8px 0; line-height:1.35; font-size:15.5px;
  background: rgba(255,255,255,.18); border: 1px solid rgba(255,255,255,.26);
  padding:8px 10px; border-radius:12px; transition: transform .12s ease, background .2s ease;
}
.back-list li:hover{ transform: translateY(-1px); background: rgba(255,255,255,.24); }
.li-ico{ width:22px; text-align:center; filter: drop-shadow(0 2px 3px rgba(0,0,0,.15)); }

/* bouton base */
.cta{
  align-self:flex-start; text-decoration:none; font-weight:900;
  background:#fff; color:#0f172a; padding:12px 18px; border-radius:16px;
  border:1px solid rgba(14,30,64,.08); box-shadow:0 10px 24px rgba(0,0,0,.20);
  transition: transform .15s ease, box-shadow .15s ease, background .2s ease;
}
.cta:hover{ transform: translateY(-2px) scale(1.04); box-shadow: 0 14px 30px rgba(0,0,0,.25); background:#fdfdfd; }

/* Uniformisation stricte */
.cta-uni{
  min-width: 220px;       /* => identique sur les 4 cartes */
  padding: 12px 20px;
  text-align: center;
}

/* ruban coin */
.ribbon{
  position:absolute; top:10px; right:-14px;
  background: linear-gradient(90deg, var(--accent), color-mix(in srgb, var(--accent) 60%, #ffd36e));
  color:#fff; font-weight:900; font-size:12px; padding:6px 18px; transform: rotate(35deg);
  box-shadow: 0 8px 18px rgba(0,0,0,.15); border-radius:10px;
}

/* étincelles décoratives */
.sparkles{
  position:absolute; inset:-10px; pointer-events:none; border-radius:26px;
  background:
    radial-gradient(6px 6px at 10% 15%, rgba(255,255,255,.7) 0 30%, transparent 31%),
    radial-gradient(5px 5px at 80% 35%, rgba(255,255,255,.6) 0 30%, transparent 31%),
    radial-gradient(4px 4px at 30% 80%, rgba(255,255,255,.55) 0 30%, transparent 31%);
  animation: twinkle 2.8s ease-in-out infinite alternate; opacity:.6;
}
@keyframes twinkle{ 0%{ transform: scale(1); filter: blur(0px); opacity:.35; } 100%{ transform: scale(1.02); filter: blur(1px); opacity:.7; } }

/* décor */
.decor{ position:absolute; inset:0; z-index:1; pointer-events:none; }
.cloud{ position:absolute; width:340px; height:120px; border-radius:80px; background:
  radial-gradient(closest-side, #fff 96%, transparent 97%) 20% 50%/110px 110px no-repeat,
  radial-gradient(closest-side, #fff 96%, transparent 97%) 50% 40%/140px 140px no-repeat,
  radial-gradient(closest-side, #fff 96%, transparent 97%) 75% 55%/120px 120px no-repeat,
  linear-gradient(#fff,#fff);
  filter: drop-shadow(0 12px 24px rgba(90,120,180,.18)); opacity:.65; animation: drift 40s linear infinite;
}
.c1{ top:6%; left:-10%; animation-duration:48s; }
.c2{ top:18%; right:-12%; animation-duration:44s; animation-direction:reverse; }
.c3{ bottom:10%; left:-12%; animation-duration:52s; }
@keyframes drift{ from{ transform:translateX(0) } to{ transform:translateX(120vw) } }

.balloon{ position:absolute; width:120px; height:160px; border-radius:60px 60px 60px 60px/80px 80px 70px 70px; box-shadow: inset -10px -12px 30px rgba(0,0,0,.15); opacity:.22; filter:saturate(1.05); animation: float 8s ease-in-out infinite; }
.balloon:after{ content:""; position:absolute; width:2px; height:60px; background:rgba(0,0,0,.1); left:50%; transform:translateX(-50%); bottom:-55px; }
.b1{ background:linear-gradient(#ff8ab6,#ffd3e5); left:6%; top:12%; animation-delay:0s; }
.b2{ background:linear-gradient(#7aa7ff,#c4e0ff); right:8%; top:18%; animation-delay:.6s; }
.b3{ background:linear-gradient(#a7f3d0,#e7ffe8); left:12%; bottom:10%; animation-delay:1.2s; }
@keyframes float{ 0%,100%{ transform: translateY(0) } 50%{ transform: translateY(-16px) } }

.stars{ position:absolute; inset:0; background:
  radial-gradient(1px 1px at 10% 20%, rgba(0,0,0,.08) 50%, transparent 51%),
  radial-gradient(1px 1px at 40% 80%, rgba(0,0,0,.08) 50%, transparent 51%),
  radial-gradient(1px 1px at 70% 30%, rgba(0,0,0,.08) 50%, transparent 51%);
}

/* Thèmes */
.theme-glass .flip-card{ border:1px solid rgba(14,30,64,.08); }
.theme-cream .flip-card{ background: linear-gradient(180deg,#fff7f0,#ffffff); border:1px solid rgba(243,180,120,.25); box-shadow: 0 18px 40px rgba(243,180,120,.18); }
.theme-cream .media{ background: radial-gradient(70% 70% at 50% 0%, #fff3e6 0%, #fff 70%); }
.theme-sky .flip-card{ background: linear-gradient(180deg,#f1f6ff,#fff); border:1px solid rgba(125,155,255,.25); box-shadow: 0 18px 40px rgba(125,155,255,.18); }
.theme-sky .media{ background: radial-gradient(60% 60% at 70% 0%, #eaf2ff 0%, transparent 60%), radial-gradient(60% 60% at 20% 100%, #ffeef8 0%, transparent 60%), #ffffff; }

/* --- UN SEUL BOUTON + 2 FLÈCHES --- */
.cta-wrap{
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-top: 6px;
}
.cta-arrow{
  font-weight: 900;
  font-size: 24px;
  line-height: 1;
  color: #ffffff;
  text-shadow: 0 2px 10px rgba(0,0,0,.28);
  filter: drop-shadow(0 4px 10px rgba(0,0,0,.28));
  animation: arrow-wiggle 1.2s ease-in-out infinite;
  pointer-events: none;
}
.cta-arrow.left{ transform: translateY(0); }  /* ← */
.cta-arrow.right{ transform: translateY(0); } /* → */
@keyframes arrow-wiggle{ 0%,100%{ transform: translateY(0) } 50%{ transform: translateY(-3px) } }

/* bouton bombé + halo (accent auto) */
.flip-back .cta.cta-pop{
  --btn-accent: color-mix(in srgb, var(--accent) 80%, #2563eb);
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 12px 20px;
  border-radius: 16px;
  font-weight: 900;
  cursor: pointer;
  background: radial-gradient(120% 120% at 50% 20%, #fff 0%, #fff 60%, #f7f9ff 100%) !important;
  color: var(--btn-accent);
  border: 2px solid color-mix(in srgb, var(--btn-accent) 55%, #ffffff);
  box-shadow:
    0 12px 26px rgba(0,0,0,.20),
    inset 0 -2px 0 rgba(0,0,0,.06),
    0 0 0 6px color-mix(in srgb, var(--btn-accent) 14%, #ffffff);
  background-image:
    radial-gradient(60% 80% at 50% 0%, rgba(255,255,255,.9), transparent 70%),
    linear-gradient(110deg, transparent 35%, rgba(255,255,255,.85) 50%, transparent 65%);
  background-size: 100% 100%, 220% 100%;
  animation: cta-breathe 2.4s ease-in-out infinite, cta-shine 2.6s ease-in-out infinite;
}
.flip-back .cta.cta-pop:hover{
  transform: translateY(-2px) scale(1.045);
  box-shadow:
    0 16px 34px rgba(0,0,0,.25),
    inset 0 -2px 0 rgba(0,0,0,.08),
    0 0 0 8px color-mix(in srgb, var(--btn-accent) 18%, #ffffff);
  background-position: 100% 0;
}
.flip-back .cta.cta-pop:active{ transform: translateY(0) scale(.99); }
.flip-back .cta.cta-pop:focus-visible{
  outline:none;
  box-shadow: 0 0 0 3px #fff, 0 0 0 6px color-mix(in srgb, var(--btn-accent) 70%, #0000);
}

/* halo périodique */
.cta-ping{
  position:absolute; inset:-8px; border-radius:20px;
  box-shadow: 0 0 0 0 color-mix(in srgb, var(--btn-accent) 40%, #ffffff);
  animation: cta-pulse 2.2s ease-out infinite;
  pointer-events:none;
}

/* animations bouton */
@keyframes cta-breathe{ 0%,100%{ transform: translateZ(0) } 50%{ transform: translateZ(0) scale(1.02) } }
@keyframes cta-shine{ 0%{ background-position: 0 0, -60% 0 } 60%,100%{ background-position: 0 0, 120% 0 } }
@keyframes cta-pulse{
  0%{ box-shadow: 0 0 0 0 color-mix(in srgb, var(--btn-accent) 40%, #ffffff); opacity:.55; }
  70%{ box-shadow: 0 0 0 14px color-mix(in srgb, var(--btn-accent) 0%, #ffffff); opacity:0; }
  100%{ box-shadow: 0 0 0 0 color-mix(in srgb, var(--btn-accent) 0%, #ffffff); opacity:0; }
}
`;

