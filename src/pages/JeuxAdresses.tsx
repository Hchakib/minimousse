import { useState } from 'react';
import './JeuAdresse/style.css';

interface Game {
  id: string;
  name: string;
  price: number;
  emoji: string;
  description: string;
  features: string[];
}

interface AvailabilityDay {
  date: string;
  available: boolean;
  isToday: boolean;
  isSelected: boolean;
}

export default function JeuAdresse() {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedGames, setSelectedGames] = useState<string[]>([]);
  const [showAvailability, setShowAvailability] = useState<boolean>(false);

  const games: Game[] = [
    {
      id: 'quilles',
      name: 'Quilles Finlandaises',
      price: 15,
      emoji: '🎯',
      description: 'Le jeu traditionnel scandinave qui teste votre précision !',
      features: ['Jeu en bois naturel', 'Pour tous les âges', 'Installation rapide']
    },
    {
      id: 'poches',
      name: 'Jeu de Poches Géant',
      price: 15,
      emoji: '🎪',
      description: 'Version géante du classique jeu de poches - encore plus amusant !',
      features: ['Poches géantes', 'Cibles colorées', 'Parfait en équipe']
    },
    {
      id: 'adresse',
      name: 'Jeu d\'Adresse',
      price: 15,
      emoji: '🎳',
      description: 'Défiez vos amis avec ce jeu de précision et de stratégie !',
      features: ['Multiple épreuves', 'Stratégie et habileté', 'Compétition amicale']
    }
  ];

  const isWeekend = (dateString: string): boolean => {
    const date = new Date(dateString);
    const day = date.getDay();
    return day === 0 || day === 6;
  };
  isWeekend('2024-10-12'); // Exemple d'utilisation

  // Génération du calendrier
  const generateCalendar = (): AvailabilityDay[] => {
    const days: AvailabilityDay[] = [];
    const today = new Date();

    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(today.getDate() + i);
      const dateString = date.toISOString().split('T')[0];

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
  handleDateChange;

  const handleCalendarDateSelect = (dateString: string) => {
    setSelectedDate(dateString);
    setShowAvailability(false);
  };

  const handleGameSelect = (gameId: string) => {
    setSelectedGames(prev =>
      prev.includes(gameId)
        ? prev.filter(id => id !== gameId)
        : [...prev, gameId]
    );
  };

  const handleCheckAvailability = (): void => {
    setShowAvailability(true);
  };

  const handleReservation = (): void => {
    console.log('Réservation jeux d\'adresse:', {
      date: selectedDate,
      games: selectedGames,
      total: calculateTotal()
    });
  };

  const calculateTotal = (): number => {
    return selectedGames.length * 15;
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

  const getSelectedGamesDetails = () => {
    return games.filter(game => selectedGames.includes(game.id));
  };

  return (
    <div className="jeu-adresse-container">
      {/* Section Héro */}
      <section className="adresse-hero">
        <div className="hero-content">
          <h1 className="hero-title">Jeux d'<span className="title-accent">Adresse</span> !</h1>
          <p className="hero-subtitle">Défiez vos amis en <span className="text-pop">toute convivialité</span> ! 🎯🎪</p>
          <div className="price-badge">
            <div className="bubble-price">15$</div>
            <span className="price-label">par jeu • par jour</span>
          </div>
          <div className="floating-elements">
            <div className="floating element-1">🎯</div>
            <div className="floating element-2">🎪</div>
            <div className="floating element-3">🎳</div>
          </div>
        </div>
        <div className="hero-media">
          <div className="adresse-visual">
            <div className="games-preview">
              <div className="game-emoji large">🎯</div>
              <div className="game-emoji medium">🎪</div>
              <div className="game-emoji small">🎳</div>
            </div>
            <div className="adresse-features">
              <div className="feature-bubble fun">Amusant</div>
              <div className="feature-bubble social">Social</div>
              <div className="feature-bubble skill">Adresse</div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Sélection des Jeux */}
      <section className="games-selection">
        <h2 className="section-title">Choisissez Vos Défis ! 🎮</h2>
        <p className="section-subtitle">Mélangez et associez les jeux pour encore plus de fun ! 🎉</p>

        <div className="games-grid">
          {games.map((game) => (
            <div
              key={game.id}
              className={`game-card magic-card ${selectedGames.includes(game.id) ? 'selected' : ''
                }`}
              onClick={() => handleGameSelect(game.id)}
            >
              <div className="game-header">
                <div className="game-emoji">{game.emoji}</div>
                <h3>{game.name}</h3>
                <div className="game-price">{game.price}$</div>
              </div>

              <p className="game-description">{game.description}</p>

              <div className="game-features">
                {game.features.map((feature, index) => (
                  <div key={index} className="feature-tag">
                    ✅ {feature}
                  </div>
                ))}
              </div>

              <div className="selection-indicator">
                {selectedGames.includes(game.id) ? '✓ Sélectionné' : '👆 Cliquez pour sélectionner'}
              </div>
            </div>
          ))}
        </div>

        {/* Promotion Bundle */}
        <div className="bundle-promo magic-card">
          <div className="bundle-header">
            <div className="bundle-emoji">🎁</div>
            <div className="bundle-info">
              <h3>Offre Spéciale Bundle !</h3>
              <p>Prenez les 3 jeux et créez votre propre parcours d'adresse !</p>
            </div>
          </div>
          <div className="bundle-pricing">
            <div className="bundle-price">
              <span className="original-price">45$</span>
              <span className="bundle-savings">40$</span>
            </div>
            <div className="bundle-note">Économisez 5$ avec les 3 jeux !</div>
          </div>
          <button
            className={`bundle-button ${selectedGames.length === 3 ? 'active' : ''}`}
            onClick={() => setSelectedGames(games.map(game => game.id))}
          >
            {selectedGames.length === 3 ? '✓ Bundle Sélectionné' : '🎁 Prendre les 3 Jeux'}
          </button>
        </div>
      </section>

      {/* Section Avantages */}
      <section className="advantages-section">
        <h2 className="section-title">Pourquoi Nos Jeux d'Adresse ? 🌟</h2>
        <div className="advantages-grid">
          <div className="advantage-card magic-card">
            <div className="advantage-icon">👨‍👩‍👧‍👦</div>
            <h3>Pour Tous les Âges</h3>
            <p>De 7 à 77 ans, tout le monde peut jouer !</p>
            <div className="advantage-emoji">🎯</div>
          </div>

          <div className="advantage-card magic-card">
            <div className="advantage-icon">🚗</div>
            <h3>Transport Facile</h3>
            <p>Tous les jeux tiennent dans un coffre de voiture</p>
            <div className="advantage-emoji">🎒</div>
          </div>

          <div className="advantage-card magic-card">
            <div className="advantage-icon">⚡</div>
            <h3>Setup Rapide</h3>
            <p>Installation en moins de 10 minutes</p>
            <div className="advantage-emoji">🚀</div>
          </div>

          <div className="advantage-card magic-card">
            <div className="advantage-icon">🏆</div>
            <h3>Compétition Amicale</h3>
            <p>Parfait pour les tournois entre amis</p>
            <div className="advantage-emoji">😄</div>
          </div>
        </div>
      </section>

      {/* Section Idées d'Événements */}
      <section className="events-section">
        <h2 className="section-title">Idées d'Événements Parfaits ! 💡</h2>
        <div className="events-grid">
          <div className="event-card magic-card">
            <div className="event-icon">🎂</div>
            <h3>Anniversaires</h3>
            <p>Animation garantie pour les fêtes</p>
          </div>
          <div className="event-card magic-card">
            <div className="event-icon">👨‍👩‍👧‍👦</div>
            <h3>Réunions Familiales</h3>
            <p>Jeux intergénérationnels parfaits</p>
          </div>
          <div className="event-card magic-card">
            <div className="event-icon">🏢</div>
            <h3>Événements d'Entreprise</h3>
            <p>Team building amusant et original</p>
          </div>
          <div className="event-card magic-card">
            <div className="event-icon">🎓</div>
            <h3>Fêtes Scolaires</h3>
            <p>Animation éducative et ludique</p>
          </div>
        </div>
      </section>

      {/* Section Calendrier */}
      <section className="calendar-section">
        <h2 className="section-title">📅 Calendrier des Disponibilités</h2>
        <p className="calendar-subtitle">Choisissez votre date de défi !</p>

        <div className="calendar-container magic-card">
          <div className="calendar-header">
            <div className="calendar-title">
              <span className="calendar-emoji">🎯</span>
              Prochaines Disponibilités
              <span className="calendar-emoji">🎪</span>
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
            <h3>🎯 Votre Sélection de Jeux</h3>
          </div>

          <div className="summary-details">
            {selectedDate && (
              <div className="summary-item">
                <span className="summary-label">Date de location:</span>
                <span className="summary-value">{formatDisplayDate(selectedDate)}</span>
              </div>
            )}

            {selectedGames.length > 0 ? (
              <>
                <div className="summary-item">
                  <span className="summary-label">Jeux sélectionnés:</span>
                  <span className="summary-value">
                    {getSelectedGamesDetails().map(game => game.name).join(', ')}
                  </span>
                </div>

                <div className="summary-item">
                  <span className="summary-label">Nombre de jeux:</span>
                  <span className="summary-value">{selectedGames.length}</span>
                </div>

                <div className="summary-item">
                  <span className="summary-label">Prix des jeux:</span>
                  <span className="summary-value">{calculateTotal()}$</span>
                </div>

                {selectedGames.length === 3 && (
                  <div className="summary-item discount">
                    <span className="summary-label">Réduction bundle:</span>
                    <span className="summary-value">-5$</span>
                  </div>
                )}

                <div className="summary-total">
                  <span className="total-label">Total:</span>
                  <span className="total-value">
                    {selectedGames.length === 3 ? 40 : calculateTotal()}$
                  </span>
                </div>
              </>
            ) : (
              <div className="no-selection">
                <div className="no-selection-emoji">🎯</div>
                <p>Sélectionnez au moins un jeu pour continuer</p>
              </div>
            )}
          </div>

          {selectedDate && selectedGames.length > 0 && (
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
                      <p>Vos jeux sont disponibles pour cette date !</p>
                    </div>
                  </div>
                  <button
                    className="cta-button epic-button reserve-btn"
                    onClick={handleReservation}
                  >
                    🚀 Réserver Mes Jeux !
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
          <h2>Prêt à Défier vos Amis ? 🏆</h2>
          <p>Créez des souvenirs mémorables avec nos jeux d'adresse !</p>
          <button
            className="cta-button epic-button"
            onClick={handleReservation}
            disabled={selectedGames.length === 0}
          >
            🎯 Je Lance le Défi !
          </button>
        </div>
        <div className="cta-decoration">
          <div className="decoration-item">🎯</div>
          <div className="decoration-item">🎪</div>
          <div className="decoration-item">🎳</div>
        </div>
      </section>
    </div>
  );
}