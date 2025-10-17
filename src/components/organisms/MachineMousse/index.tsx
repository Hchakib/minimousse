import React from "react";
import machineMousse01 from "../../../assets/images/NosMachines/machine-a-mousse-01.png";
import machineMousse02 from "../../../assets/images/NosMachines/machine-a-mousse-02.png";
import "./styles.css";

export const MachineMousse: React.FC = () => {
  return (
    <section className="machine-mousse">

      <div className="bubbles">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className={`bubble bubble-${i + 1}`} />
        ))}
      </div>

      <div className="machine-mousse__container">
        <div className="machine-mousse__info-container">
          <div className="machine-mousse__images-container">
            <img
              src={machineMousse01}
              alt="Machine à mousse"
              className="machine-mousse__image"
            />
            <img
              src={machineMousse02}
              alt="Machine à mousse"
              className="machine-mousse__image"
            />
          </div>
          <div className="machine-mousse__info-texts">
            <h2 className="title-bounce">Location - Machine à mousse</h2>
            <span>
              <b>125 $</b> - incluant 1 sachet de mousse (1h)
            </span>
            <span>Transport : entre dans une valise de voiture</span>
            <div>
              <h3>Vous aurez besoin :</h3>
              <ul>
                <li>1 boyau d'arrosage</li>
                <li>Une prise électrique</li>
                <li>Ne tache pas les vétements ni la peau</li>
                <li>Doux pour la végétation</li>
                <li>Ne brûle pas le gazon ni les plantes</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="machine-mousse__text-container">
          <span className="machine-mousse__text shiny-text">
            Sachet de mousse supplémentaire: 30$
          </span>
        </div>
      </div>
    </section>
  );
};
