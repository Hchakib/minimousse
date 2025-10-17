import { useState } from 'react';
import './PlanchePagaie/style.css';

interface PricingTier {
  days: number;
  priceBeforeTax: string;
  priceAfterTax: number;
  savings?: string;
  esavings?: string;
  popular?: boolean;
}

interface AvailabilityDay {
  date: string;
  available: boolean;
  isToday: boolean;
  isSelected: boolean;
}

export default function PlanchePagaie() {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedDays, setSelectedDays] = useState<number>(1);
  const [showAvailability, setShowAvailability] = useState<boolean>(false);
  const [lifeJackets, setLifeJackets] = useState<number>(0);

  const pricingTiers: PricingTier[] = [
    { days: 1, priceBeforeTax: "43,49$", priceAfterTax: 50, savings: "Économisez 20%" },
    { days: 2, priceBeforeTax: "60,88$", priceAfterTax: 70, esavings: "Promostion" },
    { days: 3, priceBeforeTax: "78,28$", priceAfterTax: 90 },
    { days: 4, priceBeforeTax: "95,67$", priceAfterTax: 110 },
    { days: 5, priceBeforeTax: "113,07$", priceAfterTax: 130 },
    { days: 6, priceBeforeTax: "130,46$", priceAfterTax: 150 },
    { days: 7, priceBeforeTax: "147,86$", priceAfterTax: 170, savings: "Meilleure offre" }
  ];

  const lifeJacketPrice = 7;

  // Génération du calendrier
  const generateCalendar = (): AvailabilityDay[] => {
    const days: AvailabilityDay[] = [];
    const today = new Date();

    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(today.getDate() + i);
      const dateString = date.toISOString().split('T')[0];

      const available = Math.random() > 0.3;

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
  };

  const handleReservation = (): void => {
    console.log('Réservation planche à pagaie:', {
      date: selectedDate,
      days: selectedDays,
      lifeJackets: lifeJackets,
      total: calculateTotal()
    });
  };

  const calculateTotal = (): number => {
    const selectedTier = pricingTiers.find(tier => tier.days === selectedDays);
    const lifeJacketsTotal = lifeJackets * lifeJacketPrice;
    return (selectedTier?.priceAfterTax || 0) + lifeJacketsTotal;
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

  const getEndDate = (startDate: string, days: number): string => {
    const date = new Date(startDate);
    date.setDate(date.getDate() + days - 1);
    return date.toLocaleDateString('fr-CA', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="planche-pagaie-container">
      {/* Section Héro */}
      <section className="pagaie-hero">
        <div className="hero-content">
          <h1 className="hero-title">Planche à <span className="title-accent">Pagaie</span> !</h1>
          <p className="hero-subtitle">Glissez sur l'eau en <span className="text-pop">toute sérénité</span> ! 🌊🛶</p>
          <div className="price-badge">
            <div className="bubble-price">À partir de 50$</div>
            <span className="price-label">Taxes incluses !</span>
          </div>
          <div className="floating-elements">
            <div className="floating element-1">🌊</div>
            <div className="floating element-2">🛶</div>
            <div className="floating element-3">⚡</div>
          </div>
        </div>
        <div className="hero-media">
          <div className="pagaie-visual">
            <div className="pagaie-icon">🛶</div>
            <div className="pagaie-features">
              <div className="feature-bubble safety">Sécurité</div>
              <div className="feature-bubble fun">Plaisir</div>
              <div className="feature-bubble nature">Nature</div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Tarification */}
      <section className="pricing-section">
        <h2 className="section-title">Choisissez Votre Aventure ! 💰</h2>
        <p className="section-subtitle">Plus vous louez longtemps, plus vous économisez ! 🎉</p>

        <div className="pricing-grid">
          {pricingTiers.map((tier) => (
            <div
              key={tier.days}
              className={`pricing-tier magic-card ${tier.popular ? 'popular' : ''} ${selectedDays === tier.days ? 'selected' : ''
                }`}
              onClick={() => setSelectedDays(tier.days)}
            >
              {tier.popular && <div className="popular-badge">🌟 Populaire</div>}
              {tier.savings && <div className="savings-badge">💸 {tier.savings}</div>}

              <div className="tier-header">
                <h3>{tier.days} Jour{tier.days > 1 ? 's' : ''}</h3>
                <div className="days-emoji">{'🛶'.repeat(Math.min(tier.days, 5))}</div>
              </div>

              <div className="price-comparison">
                <div className="price-before">Avant taxes: {tier.priceBeforeTax}</div>
                <div className="price-after">{tier.priceAfterTax}$</div>
                <div className="tax-note">Taxes incluses</div>
              </div>

              <div className="daily-rate">
                ≈ {(tier.priceAfterTax / tier.days).toFixed(0)}$/jour
              </div>

              <button
                className={`select-button ${selectedDays === tier.days ? 'selected' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedDays(tier.days);
                }}
              >
                {selectedDays === tier.days ? '✓ Sélectionné' : 'Choisir'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Section Équipement de Sécurité */}
      <section className="safety-section">
        <h2 className="section-title">Équipement de Sécurité 🦺</h2>
        <div className="safety-equipment magic-card">
          <div className="safety-header">
            <div className="safety-icon">🎽</div>
            <div className="safety-info">
              <h3>Gilets de Sauvetage</h3>
              <p>Sécurité obligatoire pour toute sortie en planche</p>
            </div>
            <div className="safety-price">
              <div className="price">7$</div>
              <div className="price-note">par gillet • taxes incluses</div>
            </div>
          </div>

          <div className="lifejacket-selector">
            <label>Nombre de gilets nécessaires:</label>
            <div className="counter-controls">
              <button
                className="counter-btn"
                onClick={() => setLifeJackets(Math.max(0, lifeJackets - 1))}
                disabled={lifeJackets === 0}
              >
                -
              </button>
              <span className="counter-value">{lifeJackets}</span>
              <button
                className="counter-btn"
                onClick={() => setLifeJackets(lifeJackets + 1)}
              >
                +
              </button>
            </div>
            <div className="lifejacket-total">
              Total gilets: <strong>{lifeJackets * lifeJacketPrice}$</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Section Avantages */}
      <section className="advantages-section">
        <h2 className="section-title">Pourquoi Choisir Notre Planche ? 🌟</h2>
        <div className="advantages-grid">
          <div className="advantage-card magic-card">
            <div className="advantage-icon">🛶</div>
            <h3>Stable & Sécuritaire</h3>
            <p>Idéal pour débutants et experts</p>
            <div className="advantage-emoji">👍</div>
          </div>

          <div className="advantage-card magic-card">
            <div className="advantage-icon">🚗</div>
            <h3>Transport Facile</h3>
            <p>Sur le toit de n'importe quelle voiture</p>
            <div className="advantage-emoji">🎒</div>
          </div>

          <div className="advantage-card magic-card">
            <div className="advantage-icon">⚡</div>
            <h3>Setup Rapide</h3>
            <p>Prête à l'emploi en 5 minutes</p>
            <div className="advantage-emoji">🚀</div>
          </div>

          <div className="advantage-card magic-card">
            <div className="advantage-icon">🌊</div>
            <h3>Tous les Plans d'Eau</h3>
            <p>Lacs, rivières et mer calme</p>
            <div className="advantage-emoji">💧</div>
          </div>
        </div>
      </section>

      {/* Section Calendrier */}
      <section className="calendar-section">
        <h2 className="section-title">📅 Calendrier des Disponibilités</h2>
        <p className="calendar-subtitle">Choisissez votre date de départ !</p>

        <div className="calendar-container magic-card">
          <div className="calendar-header">
            <div className="calendar-title">
              <span className="calendar-emoji">🛶</span>
              Prochaines Disponibilités
              <span className="calendar-emoji">🌊</span>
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

        {/* Récapitulatif de Réservation */}
        <div className="booking-summary magic-card">
          <div className="summary-header">
            <h3>🎯 Votre Sélection</h3>
          </div>

          <div className="summary-details">
            {selectedDate && (
              <div className="summary-item">
                <span className="summary-label">Date de départ:</span>
                <span className="summary-value">{formatDisplayDate(selectedDate)}</span>
              </div>
            )}

            <div className="summary-item">
              <span className="summary-label">Durée:</span>
              <span className="summary-value">{selectedDays} jour{selectedDays > 1 ? 's' : ''}</span>
            </div>

            {selectedDate && (
              <div className="summary-item">
                <span className="summary-label">Date de retour:</span>
                <span className="summary-value">{getEndDate(selectedDate, selectedDays)}</span>
              </div>
            )}

            <div className="summary-item">
              <span className="summary-label">Location planche:</span>
              <span className="summary-value">
                {pricingTiers.find(t => t.days === selectedDays)?.priceAfterTax}$
              </span>
            </div>

            {lifeJackets > 0 && (
              <div className="summary-item">
                <span className="summary-label">{lifeJackets} gilet{lifeJackets > 1 ? 's' : ''} de sauvetage:</span>
                <span className="summary-value">{lifeJackets * lifeJacketPrice}$</span>
              </div>
            )}

            <div className="summary-total">
              <span className="total-label">Total:</span>
              <span className="total-value">{calculateTotal()}$</span>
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
                      <strong>Super ! 🎉</strong>
                      <p>Votre planche est disponible pour ces dates !</p>
                    </div>
                  </div>
                  <button
                    className="cta-button epic-button reserve-btn"
                    onClick={handleReservation}
                  >
                    🚀 Réserver Ma Planche !
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Section CTA Final */}
      <section className="final-cta">
        <div className="cta-content">
          <h2>Prêt à Pagayer ? 🌊</h2>
          <p>Des souvenirs inoubliables sur l'eau vous attendent !</p>
          <button
            className="cta-button epic-button"
            onClick={handleReservation}
          >
            🛶 Je Pars à l'Aventure !
          </button>
        </div>
        <div className="cta-decoration">
          <div className="decoration-item">🌊</div>
          <div className="decoration-item">🛶</div>
          <div className="decoration-item">⚡</div>
        </div>
      </section>
    </div>
  );
}