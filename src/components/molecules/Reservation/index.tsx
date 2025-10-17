import type React from "react";
import { Link } from "react-router-dom";
import Button from "../../atoms/Button";
import "./styles.css";

export const Reservation: React.FC = () => {
  const handleClick = () => {
    window.location.href = "tel:+14507500261";
  };

  return (
    <>
      <div className="reservation__text-container">
        <span className="reservation__text">Pour réserver :</span>
        <span className="reservation__text">
          Rendez vous sur notre page Facebook :{" "}
          <Link
            to="https://www.facebook.com/profile.php?id=100043332654721"
            target="_blank"
            rel="noopener noreferrer"
            className="reservation__link"
          >
            Jeux Gonflables Mini Mousse
          </Link>
        </span>
        <span className="reservation__text">
          Location jeux gonflables mini mousse par Messenger
        </span>
        <span className="reservation__text">
          ou par texto et appel téléphonique
        </span>
      </div>
      <Button
        label="Réservation"
        variant="primary"
        onClick={handleClick}
        title="(450) 750-0261"
      />
    </>
  );
};
