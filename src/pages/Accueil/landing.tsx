import React, { useEffect, useRef, useState } from "react";
import "./landing.css";

type Card = {
  id: number;
  title: string;
  images: string[];
};

const cards: Card[] = [
  { id: 1, title: "Jeux gonflables", images: ["jeux_gonflables/j_g1.jpg", "jeux_gonflables/j_g2.webp", "jeux_gonflables/j_g3.jpg","jeux_gonflables/j_g4.jpg"] },
  { id: 2, title: "Nos machines", images: ["machines/m1.jpg", "machines/m2.jpg", "machines/m3.jpg","machines/m4.jpg"] },
  { id: 3, title: "Nos mascotes", images: ["mascotes/ma1.avif", "mascotes/ma2.jpg", "mascotes/ma3.png","mascotes/ma4.png"] },
  { id: 4, title: "Jeu le splash", images: ["splash/splash1.jpg", "splash/splash2.webp", "splash/splash3.avif"] },
  { id: 5, title: "Jeux d'adresse", images: ["jeux_d'adresse/j_a1.jpg", "jeux_d'adresse/j_a2.jpg", "jeux_d'adresse/j_a3.jpg","jeux_d'adresse/j_a4.jpeg"] },
  { id: 6, title: "Autres", images: ["autres/a1.avif", "autres/a2.webp", "autres/a3.png"] },
];

const RotatingCarousel: React.FC = () => {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const spinRef = useRef(0);
  const pausedRef = useRef(false);
  const speedRef = useRef(20);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;

      if (!pausedRef.current && ringRef.current) {
        spinRef.current = (spinRef.current + speedRef.current * dt) % 360;
        ringRef.current.style.setProperty("--spin", `${spinRef.current}deg`);
      }

      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div>
      <div className="header-section">
        <h2>
          Fête en vue ? Pensez aux jeux gonflables Mini-Mousse. <br />
          Créez des souvenirs inoubliables avec nos jeux gonflables sécuritaires et adaptés aux enfants de 1 à 14 ans !
        </h2>
        <div className="sparkles"></div>
      </div>

      <div
        className="carousel-scene"
        onMouseEnter={() => (pausedRef.current = true)}
        onMouseLeave={() => (pausedRef.current = false)}
      >
        <div className="animated-bg"></div>
        <div className="bubbles">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="bubble"></div>
          ))}
        </div>

        <div className="center-boundary">
          <div className="video-center" aria-hidden={false}>
            <video src="mini-mousse_video.mp4" autoPlay muted loop playsInline />
          </div>
        </div>

        <div className="carousel-ring" ref={ringRef}>
          {cards.map((card, i) => {
            const angle = i * (360 / cards.length);
            return (
              <div
                key={card.id}
                className="carousel-card"
                style={{ "--angle-base": `${angle}deg` } as React.CSSProperties}
              >
                <MiniImageCarousel images={card.images} title={card.title} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* === Mini auto-fading image carousel inside each card === */
const MiniImageCarousel: React.FC<{ images: string[]; title: string }> = ({ images, title }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setCurrent((prev) => (prev + 1) % images.length),
      2500
    );
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="card-content" role="group" aria-label={title}>
      {images.map((img, i) => (
        <img
          key={i}
          src={img}
          alt={`${title} image ${i + 1}`}
          className={`card-img ${i === current ? "active" : ""}`}
        />
      ))}
      <h3>{title}</h3>
    </div>
  );
};

export default RotatingCarousel;
