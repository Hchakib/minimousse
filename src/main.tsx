import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import MainLayout from "./layouts/MainLayout";

// pages
import Accueil from "./pages/Accueil";
import JeuxGonflables from "./pages/JeuxGonflables";
import { NosMachinesPage } from "./pages/NosMachinesPage";
import NosMascottes from "./pages/NosMascottes";
import JeuDeSplash from "./pages/JeuDeSplash";
import AbrisPop from "./pages/AbrisPop";
import PlanchesPagaies from "./pages/PlanchesPagaies";
import JeuxAdresses from "./pages/JeuxAdresses";
import Reglements from "./pages/Reglements";
import Catalogue from "./pages/CatalogueSection.tsx";
import Reservation from "./pages/Reserver/index.tsx";
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/jeux-gonflables" element={<JeuxGonflables />} />
          <Route path="/nos-machines" element={<NosMachinesPage />} />
          <Route path="/nos-mascottes" element={<NosMascottes />} />
          <Route path="/jeu-de-splash" element={<JeuDeSplash />} />
          <Route path="/abris-pop" element={<AbrisPop />} />
          <Route path="/planches-pagaies" element={<PlanchesPagaies />} />
          <Route path="/jeux-adresses" element={<JeuxAdresses />} />
          <Route path="/reglements" element={<Reglements />} />
          <Route path="/catalogue" element={<Catalogue />} />
          <Route path="/Reserver" element={<Reservation />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  </React.StrictMode>
);
