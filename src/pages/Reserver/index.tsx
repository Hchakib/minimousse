import { useState } from 'react';
import './style.css';

interface Game {
    id: string;
    name: string;
    emoji: string;
    price: string;
    category: string;
}

export default function Reserver() {
    const [selectedGame, setSelectedGame] = useState<string | null>(null);

    const games: Game[] = [
        {
            id: 'splash',
            name: 'Jeu de Splash',
            emoji: '🌊',
            price: '40-50$',
            category: 'Aquatique'
        },
        {
            id: 'abris',
            name: 'Abri Pop-Up',
            emoji: '🏕️',
            price: '55$',
            category: 'Protection'
        },
        {
            id: 'pagaie',
            name: 'Planche à Pagaie',
            emoji: '🛶',
            price: '50-170$',
            category: 'Nautique'
        },
        {
            id: 'quilles',
            name: 'Quilles Finlandaises',
            emoji: '🎯',
            price: '15$',
            category: 'Adresse'
        },
        {
            id: 'poches',
            name: 'Jeu de Poches Géant',
            emoji: '🎪',
            price: '15$',
            category: 'Adresse'
        },
        {
            id: 'adresse',
            name: 'Jeu d\'Adresse',
            emoji: '🎳',
            price: '15$',
            category: 'Adresse'
        }
    ];

    const handleBookNow = (gameId: string) => {
        setSelectedGame(gameId);
        // Redirection vers la page détaillée du jeu
        window.location.href = `/jeu/${gameId}`;
    };

    const handleQuickBook = (gameId: string) => {
        // Logique pour réservation rapide
        console.log('Réservation rapide pour:', gameId);
        alert(`🎉 Réservation rapide initiée pour ${games.find(g => g.id === gameId)?.name}`);
    };

    return (
        <div className="reserver-container">
            {/* Section Héro */}
            <section className="reserver-hero">
                <div className="hero-content">
                    <h1 className="hero-title">Réserver <span className="title-accent">Maintenant</span></h1>
                    <p className="hero-subtitle">Choisissez votre jeu et réservez en <span className="text-pop">2 clics</span> ! ⚡</p>
                    <div className="quick-stats">
                        <div className="stat">
                            <div className="stat-number">{games.length}</div>
                            <div className="stat-label">Jeux Disponibles</div>
                        </div>
                        <div className="stat">
                            <div className="stat-number">⚡</div>
                            <div className="stat-label">Réservation Rapide</div>
                        </div>
                        <div className="stat">
                            <div className="stat-number">🎯</div>
                            <div className="stat-label">Disponible Aujourd'hui</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Filtres Rapides */}
            <section className="filters-section">
                <div className="filters-container">
                    <h3>Filtrer par Catégorie</h3>
                    <div className="filter-buttons">
                        <button className="filter-btn active">Tous</button>
                        <button className="filter-btn">Aquatique</button>
                        <button className="filter-btn">Adresse</button>
                        <button className="filter-btn">Nautique</button>
                        <button className="filter-btn">Protection</button>
                    </div>
                </div>
            </section>

            {/* Grille des Jeux */}
            <section className="games-grid-section">
                <div className="games-grid">
                    {games.map((game) => (
                        <div
                            key={game.id}
                            className={`game-card quick-card ${selectedGame === game.id ? 'selected' : ''}`}
                        >
                            <div className="card-header">
                                <div className="game-emoji">{game.emoji}</div>
                                <div className="game-category">{game.category}</div>
                            </div>

                            <div className="card-content">
                                <h3 className="game-name">{game.name}</h3>
                                <div className="game-price">{game.price}</div>
                            </div>

                            <div className="card-actions">
                                <button
                                    className="btn-quick-book"
                                    onClick={() => handleQuickBook(game.id)}
                                >
                                    ⚡ Réserver Rapide
                                </button>
                                <button
                                    className="btn-details"
                                    onClick={() => handleBookNow(game.id)}
                                >
                                    📅 Voir Détails
                                </button>
                            </div>

                            <div className="card-badge">
                                <span className="badge-text">Disponible</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Section Réservation Express */}
            <section className="express-section">
                <div className="express-card">
                    <div className="express-header">
                        <div className="express-emoji">🚀</div>
                        <div className="express-content">
                            <h2>Réservation Express</h2>
                            <p>Vous savez déjà ce que vous voulez? Réservez en un clic!</p>
                        </div>
                    </div>

                    <div className="express-buttons">
                        <button className="express-btn whatsapp">
                            📱 Réserver par WhatsApp
                        </button>
                        <button className="express-btn phone">
                            📞 Appeler Maintenant
                        </button>
                        <button className="express-btn email">
                            ✉️ Envoyer un Email
                        </button>
                    </div>
                </div>
            </section>

            {/* Section Assistance */}
            <section className="assistance-section">
                <div className="assistance-grid">
                    <div className="assistance-card">
                        <div className="assistance-icon">🕒</div>
                        <h3>Disponible 7/7</h3>
                        <p>Réservation en ligne 24h/24</p>
                    </div>
                    <div className="assistance-card">
                        <div className="assistance-icon">✅</div>
                        <h3>Confirmation Immédiate</h3>
                        <p>Recevez votre confirmation par SMS</p>
                    </div>
                    <div className="assistance-card">
                        <div className="assistance-icon">🛡️</div>
                        <h3>Paiement Sécurisé</h3>
                        <p>Transaction 100% sécurisée</p>
                    </div>
                    <div className="assistance-card">
                        <div className="assistance-icon">🎯</div>
                        <h3>Disponibilité en Temps Réel</h3>
                        <p>Calendrier mis à jour instantanément</p>
                    </div>
                </div>
            </section>
        </div>
    );
}