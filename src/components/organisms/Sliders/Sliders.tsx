import React from "react";
import ploufParty from "../../../assets/images/NosMachines/plouf-party.jpg";
import megaSlide from "../../../assets/images/NosMachines/mega-slide.jpg";
import "./styles.css";
import { Reservation } from "../../molecules/Reservation";

export const Sliders: React.FC = () => {
  return (
    <>
      <section className="sliders">
        <div className="sliders__container">
          <div className="sliders__image-container">
            <div className="plouf-party__image-container">
              <img
                src={ploufParty}
                alt="Plouf-Party"
                className="plouf-party__image"
              />
            </div>
            <div className="mega-slide__image-container">
              <img
                src={megaSlide}
                alt="Mega Slide"
                className="mega-slide__image"
              />
            </div>
          </div>

          <Reservation />
        </div>
      </section>
    </>
  );
};
