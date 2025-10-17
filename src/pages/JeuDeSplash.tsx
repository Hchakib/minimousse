import { useState } from 'react';
import './JeuDeSplash/style.css';
import logoMiniMousse from "../assets/video/Enfant.mp4";

interface PricingInfo {
  price: number;
  isWeekend: boolean;
}

interface AvailabilityDay {
  date: string;
  available: boolean;
  isToday: boolean;
  isSelected: boolean;
}

export default function JeuDeSplash() {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [showAvailability, setShowAvailability] = useState<boolean>(false);

  const isWeekend = (dateString: string): boolean => {
    const date = new Date(dateString);
    const day = date.getDay();
    return day === 0 || day === 6;
  };

  const calculatePrice = (dateString: string): number | null => {
    if (!dateString) return null;
    return isWeekend(dateString) ? 50 : 40;
  };

  const getPricingInfo = (dateString: string): PricingInfo | null => {
    if (!dateString) return null;
    const weekend = isWeekend(dateString);
    return {
      price: weekend ? 50 : 40,
      isWeekend: weekend
    };
  };

  const currentPrice = calculatePrice(selectedDate);
  const pricingInfo = getPricingInfo(selectedDate);

  // Génération du calendrier des 30 prochains jours
  const generateCalendar = (): AvailabilityDay[] => {
    const days: AvailabilityDay[] = [];
    const today = new Date();

    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(today.getDate() + i);
      const dateString = date.toISOString().split('T')[0];

      // Simulation de disponibilité (80% de disponibilité)
      const available = Math.random() > 0.2;

      days.push({
        date: dateString,
        available,
        isToday: i === 0,
        isSelected: dateString === selectedDate
      });
    }

    return days;
  };

  const calendarDays = generateCalendar();

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedDate(e.target.value);
    setShowAvailability(false);
  };
  handleDateChange;

  const handleCalendarDateSelect = (dateString: string) => {
    setSelectedDate(dateString);
    setShowAvailability(false);
  };

  const handleCheckAvailability = (): void => {
    setShowAvailability(true);
    console.log('Vérification disponibilité pour:', selectedDate);
  };

  const handleReservation = (): void => {
    console.log('Début du processus de réservation');
  };

  const formatDisplayDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('fr-CA', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatDayName = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('fr-CA', { weekday: 'short' });
  };

  const formatDayNumber = (dateString: string): string => {
    return new Date(dateString).getDate().toString();
  };

  return (
    <div className="jeu-splash-container">
      {/* Section Héro */}
      <section className="splash-hero">
        <div className="hero-content">
          <h1 className="hero-title">Jeu de <span className="title-accent">Splash</span> !</h1>
          <p className="hero-subtitle">L'aventure aquatique qui fait <span className="text-pop">SPLASH</span> ! 🌊</p>
          <div className="price-badge">
            <div className="bubble-price weekday">40$</div>
            <div className="bubble-price weekend">50$</div>
            <span className="price-label">Jour de folie !</span>
          </div>
          <div className="floating-elements">
            <div className="floating bubble-1">💦</div>
            <div className="floating bubble-2">🌊</div>
            <div className="floating bubble-3">🎯</div>
          </div>
        </div>
        <div className="hero-media">
          <video
            src={logoMiniMousse}
            className="splash-video"
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="video-overlay"></div>
        </div>
      </section>

      {/* Section Détails du Produit */}
      <section className="product-details">
        <h2 className="section-title">Prêt pour l'aventure ? 🚀</h2>
        <div className="details-grid">
          <div className="description-card magic-card">
            <div className="card-sparkle">✨</div>
            <h2>Description Magique</h2>
            <p>
              Plongez dans notre <strong>univers aquatique incroyable</strong> !
              Des heures de rires, d'éclaboussures et de souvenirs mémorables
              pour les petits aventuriers 🌈
            </p>
            <div className="card-emoji">🤩</div>
          </div>

          <div className="specs-card magic-card">
            <div className="card-sparkle">🎨</div>
            <h2>Super Pouvoirs</h2>
            <div className="specs-list">
              <div className="spec-item">
                <span className="spec-icon">👶🏼👧🏽</span>
                <span>Âge des super-héros: 3-12 ans</span>
              </div>
              <div className="spec-item">
                <span className="spec-icon">⚡</span>
                <span>Installation express: 15 minutes</span>
              </div>
              <div className="spec-item">
                <span className="spec-icon">🚀</span>
                <span>Transport: Coffre de voiture</span>
              </div>
              <div className="spec-item">
                <span className="spec-icon">💦</span>
                <span>Source de pouvoir: Boyau d'arrosage</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Prix */}
      <section className="pricing-section">
        <h2 className="section-title">Tarifs de Folie ! 🎪</h2>
        <div className="pricing-cards">
          <div className={`price-card magic-card ${!pricingInfo || !pricingInfo.isWeekend ? 'highlighted' : ''}`}>
            <div className="card-ribbon">POPULAIRE</div>
            <h3>⭐ Jour de Semaine ⭐</h3>
            <div className="price-bubble">40$</div>
            <p>Lundi au Vendredi</p>
            <ul>
              <li>🎯 Location 24h de bonheur</li>
              <li>🚀 Installation magique incluse</li>
              <li>✨ Nettoyage de pro inclus</li>
            </ul>
            <div className="card-emoji">😄</div>
          </div>

          <div className={`price-card magic-card weekend-card ${pricingInfo?.isWeekend ? 'highlighted' : ''}`}>
            <h3>🎉 Fin de Semaine 🎉</h3>
            <div className="price-bubble weekend">50$</div>
            <p>Samedi et Dimanche</p>
            <ul>
              <li>🎯 Location 24h de folie</li>
              <li>🚀 Installation express incluse</li>
              <li>✨ Nettoyage premium inclus</li>
            </ul>
            <div className="card-emoji">🎊</div>
          </div>
        </div>
      </section>

      {/* Section Calendrier Magique */}
      <section className="calendar-section">
        <h2 className="section-title">📅 Calendrier Magique des Disponibilités</h2>
        <p className="calendar-subtitle">Choisis ta date d'aventure parmi les jours disponibles !</p>

        <div className="calendar-container magic-card">
          <div className="calendar-header">
            <div className="calendar-title">
              <span className="calendar-emoji">🎪</span>
              Prochaines Disponibilités
              <span className="calendar-emoji">🌈</span>
            </div>
            <div className="availability-legend">
              <div className="legend-item">
                <div className="legend-dot available-dot"></div>
                <span>Disponible</span>
              </div>
              <div className="legend-item">
                <div className="legend-dot unavailable-dot"></div>
                <span>Complet</span>
              </div>
            </div>
          </div>

          <div className="calendar-grid">
            {calendarDays.map((day) => (
              <div
                key={day.date}
                className={`calendar-day magic-card ${day.available ? 'available' : 'unavailable'
                  } ${day.isToday ? 'today' : ''} ${day.isSelected ? 'selected' : ''
                  }`}
                onClick={() => day.available && handleCalendarDateSelect(day.date)}
              >
                <div className="day-header">
                  <span className="day-name">{formatDayName(day.date)}</span>
                  {day.isToday && <span className="today-badge">Aujourd'hui</span>}
                </div>
                <div className="day-number">{formatDayNumber(day.date)}</div>
                <div className="day-status">
                  {day.available ? (
                    <span className="status-available">🎯 Libre</span>
                  ) : (
                    <span className="status-unavailable">😴 Complet</span>
                  )}
                </div>
                {day.isSelected && (
                  <div className="selected-indicator">✨</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Widget de Réservation Amélioré */}
        <div className="booking-widget-enhanced magic-card">
          <div className="booking-header">
            <h3>🎪 Ta Réservation Magique</h3>
            <div className="selected-date-display">
              {selectedDate ? (
                <div className="date-bubble">
                  <span className="date-emoji">📅</span>
                  <strong>{formatDisplayDate(selectedDate)}</strong>
                  <span className="price-bubble-small">{calculatePrice(selectedDate)}$</span>
                </div>
              ) : (
                <div className="no-date">Choisis une date dans le calendrier !</div>
              )}
            </div>
          </div>

          {selectedDate && (
            <div className="booking-actions">
              {!showAvailability ? (
                <button
                  className="cta-button magic-button availability-btn"
                  onClick={handleCheckAvailability}
                >
                  🎯 Vérifier la Disponibilité
                </button>
              ) : (
                <div className="availability-result-enhanced">
                  <div className="result-header">
                    <div className="result-emoji">✅</div>
                    <div className="result-text">
                      <strong>Super nouvelle ! 🎉</strong>
                      <p>Le jeu de splash est disponible pour cette date !</p>
                    </div>
                  </div>
                  <div className="result-details">
                    <div className="detail-item">
                      <span className="detail-emoji">💰</span>
                      <span>Prix: <strong>{currentPrice}$</strong></span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-emoji">⏰</span>
                      <span>Livraison entre 8h et 10h</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-emoji">🎁</span>
                      <span>Installation incluse</span>
                    </div>
                  </div>
                  <button
                    className="cta-button epic-button reserve-btn"
                    onClick={handleReservation}
                  >
                    🚀 Réserver Maintenant !
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Section Consignes */}
      <section className="instructions-section">
        <h2 className="section-title">Tes missions spéciales 🎮</h2>
        <div className="instructions-grid">
          <div className="instruction-card magic-card">
            <div className="instruction-icon">💺</div>
            <h3>Équipement de Super-Héros</h3>
            <p>Une chaise pliante pour l'installation</p>
            <div className="mission-badge">Mission 1</div>
          </div>
          <div className="instruction-card magic-card">
            <div className="instruction-icon">🚰</div>
            <h3>Source de Pouvoir</h3>
            <p>Boyau d'arrosage standard nécessaire</p>
            <div className="mission-badge">Mission 2</div>
          </div>
          <div className="instruction-card magic-card">
            <div className="instruction-icon">🚗</div>
            <h3>Vaisseau Spatial</h3>
            <p>Fits dans le coffre ou valise</p>
            <div className="mission-badge">Mission 3</div>
          </div>
          <div className="instruction-card magic-card">
            <div className="instruction-icon">☀️</div>
            <h3>Terrain d'Aventure</h3>
            <p>Surface plane recommandée</p>
            <div className="mission-badge">Mission 4</div>
          </div>
        </div>
      </section>

      {/* Section CTA Final */}
      <section className="final-cta">
        <div className="cta-content">
          <h2>Prêt pour la mission SPLASH ? 🌈</h2>
          <p>Rejoins l'aventure et deviens le héros de la journée !</p>
          <button
            className="cta-button epic-button"
            onClick={handleReservation}
          >
            🚀 Je veux mon aventure !
          </button>
        </div>
        <div className="cta-decoration">
          <div className="decoration-item">💦</div>
          <div className="decoration-item">🌊</div>
          <div className="decoration-item">🎯</div>
        </div>
      </section>
    </div>
  );
}