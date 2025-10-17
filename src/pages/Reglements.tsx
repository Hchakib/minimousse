import { useState } from 'react';
import './Reglements/style.css';

export default function Reglements() {
  const [acceptedRules, setAcceptedRules] = useState<string[]>([]);

  const rules = [
    {
      id: 'responsabilite',
      title: 'Responsabilité du Client',
      icon: '⚖️',
      items: [
        'En cas de perte, vol ou bris du jeu gonflable ou des équipements, la responsabilité pour le remplacement ou la réparation sera entièrement chargée au client',
        'En cas de retard sur la date et l\'heure du retour, des frais supplémentaires seront exigés'
      ]
    },
    {
      id: 'age',
      title: 'Âge & Supervision',
      icon: '👶',
      items: [
        'Âge requis: 1 à 12 ans uniquement',
        'STRICTEMENT INTERDIT: Aucun adulte dans les jeux',
        'LA SURVEILLANCE D\'UN ADULTE EST REQUISE EN TOUT TEMPS'
      ]
    },
    {
      id: 'installation',
      title: 'Installation & Conditions',
      icon: '🏗️',
      items: [
        'Le jeu doit être installé sur une surface plane',
        'En cas de pluie: vous devez entrer le jeu et le souffleur à l\'abris',
        'Entrer le jeu et le souffleur avant la rosée de la nuit'
      ]
    },
    {
      id: 'capacite',
      title: 'Capacité & Poids',
      icon: '⚖️',
      items: [
        'Maximum de 5-7 enfants par jeu à la fois',
        'Maximum 500 livres par jeu'
      ]
    },
    {
      id: 'interdictions',
      title: 'Interdictions Strictes',
      icon: '🚫',
      items: [
        'STRICTEMENT INTERDIT d\'utiliser de l\'eau dans les jeux gonflables',
        'STRICTEMENT INTERDIT de jouer avec des chaussures, sandales, bottes (bas recommandés)',
        'STRICTEMENT INTERDIT d\'introduire: sable, nourriture, breuvage, animaux et jouets'
      ]
    },
    {
      id: 'depot',
      title: 'Dépôt & Réservation',
      icon: '💰',
      items: [
        'Dépôt de 40$ par jour par jeu demandé à la prise de possession',
        'Dépôt remis au retour du jeu propre, sec et sans bris',
        'Confirmation de réservation quelques jours à l\'avance'
      ]
    },
    {
      id: 'annulation',
      title: 'Annulation & Service',
      icon: '📞',
      items: [
        'Pour toute annulation, nous aviser le plus rapidement possible',
        'NOUS NE FAISONS AUCUNE LIVRAISON NI INSTALLATION'
      ]
    },
    {
      id: 'responsabilite-civile',
      title: 'Responsabilité Civile',
      icon: '🛡️',
      items: [
        'Mini Mousse n\'est aucunement responsable des incidents ou accidents liés à l\'utilisation du jeu gonflable',
        'Attention à la négligence, mauvaise installation et non-respect des règles',
        'L\'utilisateur s\'engage à n\'engager aucun recours envers la propriétaire',
        'NOUS POSSÉDONS UNE ASSURANCE RESPONSABILITÉ CIVILE'
      ]
    }
  ];

  const toggleRuleAcceptance = (ruleId: string) => {
    setAcceptedRules(prev =>
      prev.includes(ruleId)
        ? prev.filter(id => id !== ruleId)
        : [...prev, ruleId]
    );
  };

  const allRulesAccepted = acceptedRules.length === rules.length;

  return (
    <div className="reglements-container">
      {/* Section Héro */}
      <section className="reglements-hero">
        <div className="hero-content">
          <h1 className="hero-title">Règlements de <span className="title-accent">Location</span></h1>
          <p className="hero-subtitle">Pour une expérience <span className="text-pop">sécuritaire et agréable</span> ! 🛡️</p>
          <div className="security-badge">
            <div className="badge-icon">🛡️</div>
            <div className="badge-text">
              <strong>Sécurité First</strong>
              <span>Votre tranquillité d'esprit</span>
            </div>
          </div>
        </div>
        <div className="hero-media">
          <div className="rules-visual">
            <div className="visual-icon safety">🛡️</div>
            <div className="visual-icon rules">📋</div>
            <div className="visual-icon security">👮‍♂️</div>
          </div>
        </div>
      </section>

      {/* Section Introduction */}
      <section className="introduction-section">
        <div className="intro-card magic-card">
          <div className="intro-header">
            <div className="intro-emoji">📝</div>
            <div className="intro-content">
              <h2>Important à Savoir</h2>
              <p>
                Ces règlements sont établis pour assurer la sécurité de tous et la protection
                de notre équipement. Merci de les lire attentivement avant votre location.
              </p>
            </div>
          </div>
          <div className="emergency-notice">
            <div className="emergency-icon">🚨</div>
            <div className="emergency-text">
              <strong>URGENCE / PROBLÈME?</strong>
              <span>Contactez-nous immédiatement au [VOTRE NUMÉRO]</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section Règlements Détaillés */}
      <section className="rules-section">
        <h2 className="section-title">Règlements Détaillés 📋</h2>

        <div className="rules-grid">
          {rules.map((rule, index) => (
            <div key={rule.id} className="rule-card magic-card">
              <div className="rule-header">
                <div className="rule-icon">{rule.icon}</div>
                <h3>{rule.title}</h3>
                <div className="rule-number">#{index + 1}</div>
              </div>

              <div className="rule-items">
                {rule.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="rule-item">
                    <span className="item-bullet">•</span>
                    <span className="item-text">{item}</span>
                  </div>
                ))}
              </div>

              <div className="acceptance-toggle">
                <label className="toggle-label">
                  <input
                    type="checkbox"
                    checked={acceptedRules.includes(rule.id)}
                    onChange={() => toggleRuleAcceptance(rule.id)}
                    className="toggle-input"
                  />
                  <span className="toggle-slider"></span>
                  <span className="toggle-text">
                    {acceptedRules.includes(rule.id) ? '✓ Règle acceptée' : 'Accepter cette règle'}
                  </span>
                </label>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section Acceptation Globale */}
      <section className="acceptance-section">
        <div className="acceptance-card magic-card">
          <div className="acceptance-header">
            <div className="acceptance-emoji">✅</div>
            <div className="acceptance-content">
              <h2>Acceptation des Règlements</h2>
              <p>
                En cochant toutes les cases ci-dessus, vous certifiez avoir lu, compris
                et accepté l'ensemble des règles de location.
              </p>
            </div>
          </div>

          <div className="global-acceptance">
            <label className="global-toggle-label">
              <input
                type="checkbox"
                checked={allRulesAccepted}
                onChange={() => {
                  if (allRulesAccepted) {
                    setAcceptedRules([]);
                  } else {
                    setAcceptedRules(rules.map(rule => rule.id));
                  }
                }}
                className="global-toggle-input"
              />
              <span className="global-toggle-slider"></span>
              <span className="global-toggle-text">
                {allRulesAccepted ? '🎉 Toutes les règles sont acceptées!' : '📝 J\'accepte tous les règlements'}
              </span>
            </label>
          </div>

          <div className="progress-indicator">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${(acceptedRules.length / rules.length) * 100}%` }}
              ></div>
            </div>
            <div className="progress-text">
              {acceptedRules.length} / {rules.length} règles acceptées
            </div>
          </div>
        </div>
      </section>

      {/* Section Points Clés */}
      <section className="key-points-section">
        <h2 className="section-title">Points Clés à Retenir 🎯</h2>
        <div className="key-points-grid">
          <div className="key-point-card magic-card">
            <div className="key-point-icon">👶</div>
            <h3>Âge Limite</h3>
            <p>1-12 ans seulement • Aucun adulte</p>
          </div>
          <div className="key-point-card magic-card">
            <div className="key-point-icon">💰</div>
            <h3>Dépôt de 40$</h3>
            <p>Remboursable si jeu propre et intact</p>
          </div>
          <div className="key-point-card magic-card">
            <div className="key-point-icon">🚫</div>
            <h3>Interdictions</h3>
            <p>Eau, chaussures, nourriture interdites</p>
          </div>
          <div className="key-point-card magic-card">
            <div className="key-point-icon">👀</div>
            <h3>Surveillance</h3>
            <p>Adulte requis en tout temps</p>
          </div>
        </div>
      </section>

      {/* Section Remerciement */}
      <section className="thanks-section">
        <div className="thanks-card magic-card">
          <div className="thanks-content">
            <div className="thanks-emoji">🙏</div>
            <div className="thanks-text">
              <h2>MERCI DE VOTRE COLLABORATION!</h2>
              <p>
                Votre compréhension et votre respect des règles nous aident à offrir
                un service de qualité et à maintenir nos équipements en excellent état
                pour le plaisir de tous.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Signature */}
      <section className="signature-section">
        <div className="signature-card magic-card">
          <div className="signature-header">
            <h3>Bon de Location</h3>
            <div className="signature-date">Date: ___________</div>
          </div>

          <div className="signature-fields">
            <div className="signature-field">
              <label>Nom du client:</label>
              <div className="signature-line">_________________________</div>
            </div>

            <div className="signature-field">
              <label>Signature:</label>
              <div className="signature-box"></div>
            </div>

            <div className="signature-note">
              <p>
                Je soussigné(e) reconnais avoir pris connaissance de l'ensemble des règles
                et m'engage à les respecter durant toute la durée de la location.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}