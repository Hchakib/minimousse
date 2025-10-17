"use client";

import React from "react";
import HeroFullscreenStyles from "../pages/HeroFullscreenStyles";
import CatalogueSection from "../pages/CatalogueSection";
// import HeroBleed from "@/components/jeux/HeroBleed"; // ← si tu as ton composant Hero déjà fait

export default function JeuxGonflablesPage() {
  return (
    <>
      {/* 1) Injecte les règles pour rendre le hero plein écran + centré */}
      <HeroFullscreenStyles />

 

      {/* 3) Ton catalogue (tout le 2ᵉ code emballé en composant) */}
   
    </>
  );
}
