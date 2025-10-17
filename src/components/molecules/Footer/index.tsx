import { Link } from "react-router-dom";
import logoMiniMousse from "../../../assets/images/Footer/MiniMousse.gif";
import facebookIcon from "../../../assets/images/Footer/facebook-icon.svg";
import emailIcon from "../../../assets/images/Footer/mail-icon.svg";
import phoneIcon from "../../../assets/images/Footer/phone-icon.svg";
import "./styles.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-info-container">
        <img src={logoMiniMousse} alt="Logo" className="footer-logo" />

        <div className="contact-wrapper">
          <span className="contact-title">Nous joindre</span>
          <div className="contact-line">
            <img
              src={facebookIcon}
              alt="Facebook Icon"
              className="contact-icon"
            />
            <a
              href="https://www.facebook.com/profile.php?id=100043332654721"
              className="contact-link"
            >
              Jeux Gonflables Mini Mousse
            </a>
          </div>
          <div className="contact-line">
            <img src={emailIcon} alt="E-mail Icon" className="contact-icon" />
            <a href="mailto:mela_dubois@hotmail.com" className="contact-link">
              mela_dubois@hotmail.com
            </a>
          </div>
          <div className="contact-line">
            <img src={phoneIcon} alt="Phone Icon" className="contact-icon" />
            <a href="tel:+14507500261" className="contact-link">
              +1 (450) 750-0261
            </a>
          </div>
        </div>
        <div className="horaires-wrapper">
          <span className="horaires-title">Heures d'ouverture:</span>
          <span className="horaires-line">
            Lundi au Vendredi: sur rendez-vous
          </span>
          <span className="horaires-line">Vendredi: 18h à 19h</span>
          <span className="horaires-line">Samedi: sur rendez-vous</span>
          <span className="horaires-line">
            Dimanche matin: 8h45 à 9h15 (retours)
          </span>
          <span className="horaires-line">9h15 à 9h45 (cueillettes)</span>
        </div>
        <div className="pages-wrapper">
          <span className="pages-title">Pages</span>
          <Link to="/" className="pages-link">
            Accueil
          </Link>
          <Link to="/jeux-gonflables" className="pages-link">
            Jeux Gonflables
          </Link>
          <Link to="/nos-machines" className="pages-link">
            Nos machines
          </Link>
          <Link to="/reglements" className="pages-link">
            Voir plus
          </Link>
        </div>
      </div>
      <div className="footer-inner">
        © {new Date().getFullYear()} MINI MOUSSE - Tous droits réservés.
        Développé par{" "}
        <Link
          to="https://wintechnologie.ca/"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-link"
        >
          Win Technologies
        </Link>
        .
      </div>
    </footer>
  );
}
