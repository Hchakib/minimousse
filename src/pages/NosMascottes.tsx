"use client";

import { useMemo, useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Pagination,
  Navigation,
  EffectCoverflow,
  Parallax,
} from "swiper/modules";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ChevronRight, ChevronLeft, Sparkles, Wand } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";

/* ---------- Types ---------- */
interface Service {
  img: string;
  title: string;
  desc: string;
  gender: "boy" | "girl" | "neutral";
}
type Gender = Service["gender"];
type Character =
  | "mario" | "sonic" | "angell" | "bluey" | "chase"
  | "marvel" | "poney" | "cars" | "football" | "tracto" | null;

/* ---------- Helpers ---------- */
function inferGender(title: string): Gender {
  const lower = title.toLowerCase();
  if (/princesse|poney|princess/.test(lower)) return "girl";
  if (/cars|football|monstro|heroes/.test(lower)) return "boy";
  return "neutral";
}
function detectCharacter(title: string, imgPath: string): Character {
  const s = `${title} ${imgPath}`.toLowerCase();
  if (s.includes("mario")) return "mario";
  if (s.includes("sonic")) return "sonic";
  if (s.includes("angell") || s.includes("angel")) return "angell";
  if (s.includes("bluey")) return "bluey";
  if (s.includes("chase")) return "chase";
  if (s.includes("marvel") || s.includes("hero")) return "marvel";
  if (s.includes("poney") || s.includes("pony")) return "poney";
  if (s.includes("cars") || s.includes("auto") || s.includes("voiture")) return "cars";
  if (s.includes("football") || s.includes("soccer")) return "football";
  if (s.includes("tracto") || s.includes("tractor") || s.includes("monstro")) return "tracto";
  return null;
}
function genderByCharacter(c: Character): Gender | null {
  switch (c) {
    case "mario": return "neutral";
    case "sonic": return "boy";
    case "angell": return "girl";
    case "bluey": return "neutral";
    case "chase": return "boy";
    case "marvel": return "boy";
    case "poney": return "girl";
    case "cars": return "boy";
    case "football": return "boy";
    case "tracto": return "boy";
    default: return null;
  }
}
function descByCharacter(c: Character): string | null {
  switch (c) {
    case "mario": return "Thème Mario : tuyaux, briques rigolotes • parcours 12 m • 5–12 ans.";
    case "sonic": return "Thème Sonic : glisse turbo façon Green Hill • 4–12 ans.";
    case "angell": return "Thème Princesse/Angel : nuages et étoiles • 3–10 ans.";
    case "bluey": return "Thème Bluey : grande aire + toboggan • 3–9 ans.";
    case "chase": return "Thème Pat’Patrouille (Chase) : mission amusement • 3–8 ans.";
    case "marvel": return "Thème Marvel : décor Avengers • 6–14 ans.";
    case "poney": return "Thème Poney/Princesse : licornes & paillettes • 4–10 ans.";
    case "cars": return "Thème Voitures/Cars : obstacles + glisse ~7 m • 4–12 ans.";
    case "football": return "Thème Football : buts & zone de saut • 3–10 ans.";
    case "tracto": return "Thème Tracto/Monstre : entrée très sécurisée • 2–6 ans.";
    default: return null;
  }
}
function finalizeService(base: { img: string; title: string; desc?: string }): Service {
  const c = detectCharacter(base.title, base.img);
  const desc = descByCharacter(c) ?? base.desc ?? "Aire de saut + toboggan • sécurité renforcée.";
  const forced = genderByCharacter(c);
  const gender = forced ?? inferGender(base.title);
  return { img: base.img, title: base.title, desc, gender };
}

/* Accents */
function accentForGender(g: Gender) {
  if (g === "girl") {
    return { ring: "ring-pink-500", outline: "outline-rose-400", text: "text-rose-600", badgeGrad: "from-pink-500 to-rose-600", shadow: "shadow-[0_24px_80px_rgba(236,72,153,.30)]" };
  }
  if (g === "boy") {
    return { ring: "ring-sky-500", outline: "outline-sky-400", text: "text-sky-600", badgeGrad: "from-sky-500 to-blue-700", shadow: "shadow-[0_24px_80px_rgba(14,165,233,.30)]" };
  }
  return { ring: "ring-violet-500", outline: "outline-violet-400", text: "text-violet-600", badgeGrad: "from-violet-500 to-fuchsia-600", shadow: "shadow-[0_24px_80px_rgba(139,92,246,.30)]" };
}

/* ---------- Component ---------- */
export default function ServicesCarouselTS(): JSX.Element {
  const services: Service[] = useMemo(
    () =>
      [
        { img: "./images/angell.png", title: "Angel" },
        { img: "./images/sonicc.png", title: "Sonic" },
        { img: "./images/marioo.png", title: "Mario" },
        { img: "./images/chasee.png", title: "Chase" },
        { img: "./images/blueyy.png", title: "Bluey" },
        { img: "./images/angell.png", title: "Angel" },
        { img: "./images/marioo.png", title: "Mario" },
        { img: "./images/sonicc.png", title: "Sonic" },
        { img: "./images/chasee.png", title: "Chase" },
      ].map(finalizeService),
    []
  );

  // décor spotlight
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 120, damping: 20 });
  const smy = useSpring(my, { stiffness: 120, damping: 20 });
  const spotlight = useTransform([smx, smy], () => `radial-gradient(1px 1px at 0 0, #ffffff, #ffffff)`);
  function onMouseMove(e: React.MouseEvent) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  }

  const nextRef = useRef<HTMLButtonElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const swiperRef = useRef<any>(null);

  // clavier ← →
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") swiperRef.current?.slideNext();
      if (e.key === "ArrowLeft") swiperRef.current?.slidePrev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <section
      id="services"
      className="relative min-h-[100vh] py-24 text-slate-900 bg-white overflow-hidden"
      ref={ref}
      onMouseMove={onMouseMove}
      dir="ltr"
    >
      {/* Anti-flash jusqu'à init */}
      <style>{`
        .swiper { opacity: 0; visibility: hidden; }
        .swiper.swiper-initialized { opacity: 1; visibility: visible; transition: opacity .25s ease; }

        .swiper { padding-bottom: 96px; background:#fff !important; }
        .swiper-wrapper, .swiper-slide { background:#fff !important; }
        .swiper-pagination-bullet { width: 10px; height: 10px; opacity:.5; background:#cbd5e1; }
        .swiper-pagination-bullet-active { opacity:1; transform:scale(1.2); background:#0ea5e9; }

        .card-white { isolation:isolate; background:#fff !important; position:relative; }
        .card-white .imgWrap{
          background:#fff !important;
          box-shadow: 0 12px 26px rgba(2,6,23,.10);
          border-radius: 22px;
          display:grid; place-items:center;
        }
        .card-white img{ width:92%; height:92%; object-fit:contain; }
      `}</style>

      <div className="pointer-events-none absolute inset-0 bg-white z-0" />
      <motion.div style={{ background: spotlight }} className="pointer-events-none absolute inset-0 z-0" />

      <div className="relative container mx-auto px-6 max-w-[1500px] z-10">
        <div className="flex items-center justify-center gap-3 mb-6">
          <Wand className="w-6 h-6 text-pink-500" />
          <h2 className="text-center text-5xl md:text-[64px] font-black tracking-tight">
            Des compagnons <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-pink-500">merveilleux</span>
          </h2>
          <Sparkles className="w-6 h-6 text-violet-500" />
        </div>

        {/* Flèches gauche & droite */}
        <div className="relative">
          <button
            ref={prevRef}
            aria-label="Précédent"
            className="group absolute -left-3 top-1/2 -translate-y-1/2 z-20 w-14 h-14 md:w-16 md:h-16 rounded-full border border-black/10 bg-white/90 backdrop-blur shadow-lg hover:shadow-xl transition grid place-items-center"
          >
            <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>
          <button
            ref={nextRef}
            aria-label="Suivant"
            className="group absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-14 h-14 md:w-16 md:h-16 rounded-full border border-black/10 bg-white/90 backdrop-blur shadow-lg hover:shadow-xl transition grid place-items-center"
          >
            <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>

          <Swiper
            modules={[Autoplay, Pagination, Navigation, EffectCoverflow, Parallax]}
            onSwiper={(sw) => {
              swiperRef.current = sw;
              setTimeout(() => {
                sw.params.navigation = {
                  ...(sw.params.navigation as any),
                  prevEl: prevRef.current!,
                  nextEl: nextRef.current!,
                };
                sw.navigation.init();
                sw.navigation.update();

                // active le clavier natif Swiper
                sw.params.keyboard = { enabled: true, onlyInViewport: true } as any;
                // @ts-ignore
                sw.keyboard?.enable?.();
              });
            }}
            loop
            loopAdditionalSlides={3}
            centeredSlides
            parallax
            speed={800}
            initialSlide={1}
            autoplay={{ delay: 2800, disableOnInteraction: false, pauseOnMouseEnter: true }}
          
            coverflowEffect={{ rotate: 8, stretch: 0, depth: 160, modifier: 1, slideShadows: false }}
            pagination={{ clickable: true }}
            spaceBetween={28}
            slidesPerView={1.05}
            breakpoints={{
              640: { slidesPerView: 1.25 },
              1024: { slidesPerView: 2.25 },
              1400: { slidesPerView: 2.8 },
            }}
            className="select-none"
          >
            {services.map((service, idx) => {
              const a = accentForGender(service.gender);
              return (
                <SwiperSlide key={idx} className="grid place-items-center">
                  <div
                    className={[
                      "card-white ring-4", a.ring,
                      "outline outline-[3px] outline-offset-[-2px]", a.outline,
                      "rounded-[28px]", a.shadow,
                      "w-full max-w-[620px] mx-auto",
                    ].join(" ")}
                  >
                    {/* TAG */}
                    <div
                      className={[
                        "absolute left-4 top-4 z-10",
                        "px-3.5 py-1.5 rounded-full text-sm md:text-base font-black text-white",
                        "bg-gradient-to-r", a.badgeGrad,
                        "shadow-[0_8px_28px_rgba(0,0,0,.18)]",
                      ].join(" ")}
                    >
                      {service.gender === "girl" ? "Fille ✨" : service.gender === "boy" ? "Garçon ⚡" : "Mixte ⭐"}
                    </div>

                    {/* IMAGE */}
                    <div className="imgWrap w-full aspect-[3/4] mx-auto">
                      <img src={service.img} alt={service.title} data-swiper-parallax="-8%" />
                    </div>

                    {/* Texte */}
                    <div className="p-6">
                      <h3 className={`text-2xl md:text-3xl font-extrabold ${a.text} text-center`}>{service.title}</h3>
                      <p className="text-sm md:text-base text-slate-600 mt-2 text-center">{service.desc}</p>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
