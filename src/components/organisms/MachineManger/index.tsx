import React from "react";
import snowCones from "../../../assets/images/NosMachines/location-machine-a-snow-cones.jpg";
import popCorn from "../../../assets/images/NosMachines/machines-a-popcorn.png";
import barbePapa from "../../../assets/images/NosMachines/barbe-a-papa.jpeg";
import "./styles.css";

export const MachineManger: React.FC = () => {
  return (
    <>
      <div className="machine-a-manger">
        <div className="manger__container">
          <div className="manger__text-container">
            <h2 className="manger__title">
              Venez découvrir les délices que nos machines peuvent créer!
            </h2>
            <p className="manger__subtitle">
              Des saveurs irrésistibles pour vos événements — simples à louer, et
              un plaisir pour tous!
            </p>
          </div>

          <div className="manger__image-container">
            <div className="animated-card">
              <img src={snowCones} alt="Snow Cones" className="machine__image" />
            </div>
            <div className="animated-card">
              <img src={popCorn} alt="Pop Corn" className="machine__image" />
            </div>
            <div className="animated-card">
              <img src={barbePapa} alt="Barbe à Papa" className="machine__image" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
