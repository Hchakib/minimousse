"use client";
import React, { useState, useEffect } from "react";
import "./switchfaq.css";

interface ContentItem {
  id: number;
  text: { title: string; description: string };
  image: { url: string; alt: string };
}

interface GridItemProps {
  content: ContentItem;
  showText: boolean;
}

const GridItem: React.FC<GridItemProps> = ({ content, showText }) => {
  return (
    <article className="grid-item" aria-live="polite">
      {/* face TEXTE */}
      <div className={`card-face text-face ${showText ? "is-active" : ""}`}>
        <h2 className="card-title">{content.text.title}</h2>
        <p className="card-desc">{content.text.description}</p>
      </div>

      {/* face IMAGE */}
      <div className={`card-face image-face ${!showText ? "is-active" : ""}`}>
        <img src={content.image.url} alt={content.image.alt} loading="lazy" />
        <div className="image-sheen" aria-hidden />
      </div>
    </article>
  );
};

const SwitchFAQ: React.FC = () => {
  // 0 => layout A, 1 => layout B
  const [layoutIndex, setLayoutIndex] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(6);

  const contentData: ContentItem[] = [
    {
      id: 1,
      text: {
        title: "Tout usage",
        description:
          "Résidentiel ou commercial — fêtes d’enfants, écoles, entreprises, festivals. Nos jeux font sourire tout le monde !",
      },
      image: { url: "./public/bad_meteo.jpg", alt: "Jeux gonflables" },
    },
    {
      id: 2,
      text: {
        title: "Annulation facile",
        description:
          "Météo capricieuse ? Annulez sans frais jusqu’à 48 h avant l’événement. Zéro stress, 100% fun.",
      },
      image: { url: "./public/commerciaux.png", alt: "Politique de météo" },
    },
    {
      id: 3,
      text: {
        title: "Assurance incluse",
        description:
          "Couverture responsabilité civile complète pour une tranquillité d’esprit totale.",
      },
      image: { url: "./public/installation.jpg", alt: "Assurance" },
    },
    {
      id: 4,
      text: {
        title: "Installation express",
        description:
          "On débarque, on installe en quelques minutes et c’est parti pour la fête !",
      },
      image: { url: "./public/assurance.png", alt: "Installation rapide" },
    },
  ];

  // Layouts: [TL, TR, BL, BR] => true = texte au-dessus, false = image au-dessus
  const layouts: boolean[][] = [
    [true, false, false, true], // A
    [false, true, true, false], // B
  ];

  // rotation auto
  useEffect(() => {
    const tick = setInterval(() => {
      setLayoutIndex((i) => (i + 1) % layouts.length);
      setTimeLeft(6);
    }, 6000);
    return () => clearInterval(tick);
  }, []);

  // compte à rebours (affecte l’anim CSS de la barre)
  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft((t) => (t <= 1 ? 6 : t - 1));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const current = layouts[layoutIndex];

  return (
    <section className="rotator">
      {/* décor animé */}
      <div className="bg" aria-hidden />
      <div className="bokeh" aria-hidden />

      <div className="rotator-inner">
        <header className="rotator-head">
          <h1 className="rotator-title">
            Mini-Mousse • <span>Infos utiles</span>
          </h1>
          <p className="rotator-sub">
            Tout ce qu’il faut savoir avant de réserver — simple, clair, fun ✨
          </p>

          <div
            className="progress"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={6}
            aria-valuenow={timeLeft}
          >
            <span className="bar" />
          </div>

          <div className="dots" aria-label="Mise en page">
            {layouts.map((_, i) => (
              <button
                key={i}
                className={`dot ${i === layoutIndex ? "is-active" : ""}`}
                onClick={() => {
                  setLayoutIndex(i);
                  setTimeLeft(6);
                }}
                aria-label={`Layout ${i + 1}`}
              />
            ))}
          </div>
        </header>

        <div className="grid">
          <GridItem content={contentData[0]} showText={current[0]} />
          <GridItem content={contentData[1]} showText={current[1]} />
          <GridItem content={contentData[2]} showText={current[2]} />
          <GridItem content={contentData[3]} showText={current[3]} />
        </div>
      </div>
    </section>
  );
};

export default SwitchFAQ;
