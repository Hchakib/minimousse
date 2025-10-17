import React from "react";
import { MachineMousse } from "../../components/organisms/MachineMousse";
import { Sliders } from "../../components/organisms/Sliders/Sliders";
import "./styles.css";
import { MachineManger } from "../../components/organisms/MachineManger";

export const NosMachinesPage: React.FC = () => {
  return (
    <>
      <div className="machine-mousse-page">
        <MachineMousse />

        <Sliders />

        <MachineManger />
      </div>
    </>
  );
};
