"use client";
import React from "react";
import AutoFadeCarousel from "./Accueil/AutoFadeCarousel";
import Landing from "./Accueil/landing";
import Switch from "./Accueil/switchfaq";
 import TransportJeuxCommerciaux from "./Accueil/transportJeuxCommerciaux";
const HERO_IMAGES = [
   "public/autocarousel_2.jpg",
  "public/autocarousel_3.webp",
  "public/autocarousel_6.jpg",

  "public/autocarousel_8.jpg",
 
  "public/autocarousel_1.webp",
,
];

const DESCRIPTIONS = [
  "Mega Slide –• tous âges • sécurité certifiée • montage rapide.",
  "Château Licorne – 1–10 ans • couleurs pastel • idéal anniversaires.",
  "Combo Splash – toboggan + bassin • été • boyau d’arrosage requis.",
  "Parcours Ninja – 2 pistes • esprit compétition • mousse en option.",
  "Mascottes & animation – photos, mini-jeux, ambiance garantie.",
  "Pack Fête – livraison + installation • support le jour J.",
];

export default function Accueil() {
  return (
    <>
      <AutoFadeCarousel
        images={HERO_IMAGES}
        descriptions={DESCRIPTIONS}   // retire si tu ne veux pas la carte
        height="100vh"
        intervalMs={3600}
        overlayTitle="Mini-Mousse"
        overlaySubtitle="Des sourires XXL, des couleurs qui brillent — loue ton fun aujourd’hui !"
        ctas={[
          { label: "🎈 Voir nos jeux", href: "/jeux-gonflables" },
          { label: "🎟 Réserver maintenant", href: "/reserver" },
        ]}
      />
      <main id="after-hero" />
      <Landing />
      <Switch />
      <TransportJeuxCommerciaux />
    </>
    
  );
}
