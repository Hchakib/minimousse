import { useState } from 'react';
import './AbrisPop/style.css';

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

export default function AbrisPopUp() {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [showAvailability, setShowAvailability] = useState<boolean>(false);

  const isWeekend = (dateString: string): boolean => {
    const date = new Date(dateString);
    const day = date.getDay();
    return day === 0 || day === 6;
  };

  const calculatePrice = (dateString: string): number | null => {
    if (!dateString) return null;
    return 55; // Prix fixe de 55$
  };

  const getPricingInfo = (dateString: string): PricingInfo | null => {
    if (!dateString) return null;
    return {
      price: 55,
      isWeekend: isWeekend(dateString)
    };
  };

  const currentPrice = calculatePrice(selectedDate);
  const pricingInfo = getPricingInfo(selectedDate);
  pricingInfo?.isWeekend; // Toujours false dans ce cas

  // Génération du calendrier des 30 prochains jours
  const generateCalendar = (): AvailabilityDay[] => {
    const days: AvailabilityDay[] = [];
    const today = new Date();

    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(today.getDate() + i);
      const dateString = date.toISOString().split('T')[0];

      // Simulation de disponibilité (75% de disponibilité)
      const available = Math.random() > 0.25;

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
    <div className="abris-popup-container">
      {/* Section Héro */}
      <section className="abris-hero">
        <div className="hero-content">
          <h1 className="hero-title">Abri Pop-Up <span className="title-accent">Confort</span> !</h1>
          <p className="hero-subtitle">Votre oasis de <span className="text-pop">protection</span> contre les éléments ! 🌞🌧️</p>
          <div className="price-badge">
            <div className="bubble-price">55$</div>
            <span className="price-label">Taxes incluses !</span>
          </div>
          <div className="floating-elements">
            <div className="floating element-1">☀️</div>
            <div className="floating element-2">🌧️</div>
            <div className="floating element-3">⛱️</div>
          </div>
        </div>
        <div className="hero-media">
          <div className="abris-visual">
            <div className="abris-icon">🏕️</div>
            <div className="abris-features">
              <div className="feature-bubble size">10x10</div>
              <div className="feature-bubble easy">Facile</div>
              <div className="feature-bubble transport">Valise</div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Avantages */}
      <section className="advantages-section">
        <h2 className="section-title">Votre Abri de Super-Héros ! 🦸‍♂️</h2>
        <div className="advantages-grid">
          <div className="advantage-card magic-card">
            <div className="advantage-icon">🌞</div>
            <h3>Protection Soleil</h3>
            <p>Gardez au frais même les jours les plus chauds</p>
            <div className="advantage-emoji">😎</div>
          </div>

          <div className="advantage-card magic-card">
            <div className="advantage-icon">🌧️</div>
            <h3>Anti-Pluie</h3>
            <p>Restez au sec quand la pluie s'invite</p>
            <div className="advantage-emoji">🦺</div>
          </div>

          <div className="advantage-card magic-card">
            <div className="advantage-icon">⚡</div>
            <h3>Installation Express</h3>
            <p>Montage en 5 minutes chrono !</p>
            <div className="advantage-emoji">🚀</div>
          </div>

          <div className="advantage-card magic-card">
            <div className="advantage-icon">🚗</div>
            <h3>Transport Facile</h3>
            <p>Rentre dans n'importe quelle valise de voiture</p>
            <div className="advantage-emoji">🎒</div>
          </div>
        </div>
      </section>

      {/* Section Caractéristiques */}
      <section className="specs-section">
        <h2 className="section-title">Caractéristiques Magiques ✨</h2>
        <div className="specs-details">
          <div className="specs-visual magic-card">
            <div className="dimension-display">
              <div className="dimension">10</div>
              <div className="dimension-x">x</div>
              <div className="dimension">10</div>
              <div className="dimension-unit">pieds</div>
            </div>
            <div className="size-comparison">
              <p>💡 <strong>Espace parfait</strong> pour 8-10 personnes</p>
            </div>
          </div>

          <div className="specs-list magic-card">
            <h3>Détails Techniques</h3>
            <div className="specs-items">
              <div className="spec-item">
                <span className="spec-emoji">📏</span>
                <div className="spec-text">
                  <strong>Dimensions:</strong> 10x10 pieds
                </div>
              </div>
              <div className="spec-item">
                <span className="spec-emoji">⏱️</span>
                <div className="spec-text">
                  <strong>Installation:</strong> 5 minutes seulement
                </div>
              </div>
              <div className="spec-item">
                <span className="spec-emoji">🎒</span>
                <div className="spec-text">
                  <strong>Transport:</strong> Valise de voiture
                </div>
              </div>
              <div className="spec-item">
                <span className="spec-emoji">🌦️</span>
                <div className="spec-text">
                  <strong>Protection:</strong> UV 50+ & imperméable
                </div>
              </div>
              <div className="spec-item">
                <span className="spec-emoji">👥</span>
                <div className="spec-text">
                  <strong>Capacité:</strong> 8-10 personnes
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Prix Simple */}
      <section className="pricing-section-simple">
        <h2 className="section-title">Prix Unique et Simple ! 💰</h2>
        <div className="pricing-card-simple magic-card">
          <div className="price-emoji">🏕️</div>
          <div className="simple-price">55$</div>
          <div className="price-details">par jour • Taxes incluses</div>
          <div className="included-features">
            <div className="included-item">✅ Livraison incluse</div>
            <div className="included-item">✅ Installation incluse</div>
            <div className="included-item">✅ Nettoyage inclus</div>
            <div className="included-item">✅ Assistance incluse</div>
          </div>
          <div className="price-note">Même prix en semaine et weekend ! 🎉</div>
        </div>
      </section>

      {/* Section Calendrier Magique */}
      <section className="calendar-section">
        <h2 className="section-title">📅 Calendrier des Disponibilités</h2>
        <p className="calendar-subtitle">Choisissez votre date de protection !</p>

        <div className="calendar-container magic-card">
          <div className="calendar-header">
            <div className="calendar-title">
              <span className="calendar-emoji">🏕️</span>
              Prochaines Disponibilités
              <span className="calendar-emoji">🌞</span>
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

        {/* Widget de Réservation */}
        <div className="booking-widget-enhanced magic-card">
          <div className="booking-header">
            <h3>🎪 Votre Réservation Abri</h3>
            <div className="selected-date-display">
              {selectedDate ? (
                <div className="date-bubble">
                  <span className="date-emoji">📅</span>
                  <strong>{formatDisplayDate(selectedDate)}</strong>
                  <span className="price-bubble-small">{calculatePrice(selectedDate)}$</span>
                </div>
              ) : (
                <div className="no-date">Choisissez une date dans le calendrier !</div>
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
                      <p>L'abri pop-up est disponible pour cette date !</p>
                    </div>
                  </div>
                  <div className="result-details">
                    <div className="detail-item">
                      <span className="detail-emoji">💰</span>
                      <span>Prix: <strong>{currentPrice}$</strong> (taxes incluses)</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-emoji">⏰</span>
                      <span>Livraison entre 7h et 9h</span>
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
                    🚀 Réserver Mon Abri !
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Section Utilisation */}
      <section className="usage-section">
        <h2 className="section-title">Idées d'Utilisation Géniales ! 💡</h2>
        <div className="usage-grid">
          <div className="usage-card magic-card">
            <div className="usage-icon">🎂</div>
            <h3>Fêtes & Anniversaires</h3>
            <p>Zone confortable pour les invités</p>
          </div>
          <div className="usage-card magic-card">
            <div className="usage-icon">🏖️</div>
            <h3>Journée Plage</h3>
            <p>Abri contre le soleil intense</p>
          </div>
          <div className="usage-card magic-card">
            <div className="usage-icon">🎯</div>
            <h3>Événements Sportifs</h3>
            <p>Confort pendant les tournois</p>
          </div>
          <div className="usage-card magic-card">
            <div className="usage-icon">👨‍👩‍👧‍👦</div>
            <h3>Réunions Familiales</h3>
            <p>Espace de rassemblement</p>
          </div>
        </div>
      </section>

      {/* Section CTA Final */}
      <section className="final-cta">
        <div className="cta-content">
          <h2>Prêt à être bien au sec ? 🌈</h2>
          <p>Ne laissez plus la météo gâcher vos plans !</p>
          <button
            className="cta-button epic-button"
            onClick={handleReservation}
          >
            🏕️ Je veux mon abri !
          </button>
        </div>
        <div className="cta-decoration">
          <div className="decoration-item">☀️</div>
          <div className="decoration-item">🌧️</div>
          <div className="decoration-item">⛱️</div>
        </div>
      </section>
    </div>
  );
}