import HeroWaveCanvas from './HeroWaveCanvas';
import './Hero.css';

const DIVIDER_PATH = 'M0,60 C240,118 480,14 720,46 C960,78 1200,120 1440,58 L1440,120 L0,120 Z';

export default function Hero() {
  return (
    <section id="accueil" className="hero">
      <HeroWaveCanvas />
      <div className="hero__grain" />
      <div className="hero__dim" />

      <div className="hero__content">
        <div className="hero__copy">
          <span className="hero__kicker">Bienvenue au cœur de la Provence</span>
          <h1 className="hero__title">La cuisine italo-provençale, faite maison.</h1>
          <p className="hero__lead">
            Un restaurant familial et chaleureux à Salon-de-Provence, où les saveurs
            d'Italie rencontrent celles du Sud. Tout est préparé maison, avec le cœur.
          </p>
          <div className="hero__actions">
            <a href="#reserver" className="btn btn--primary">
              Réserver une table
            </a>
            <a href="#carte" className="btn btn--ghost">
              Voir la carte
            </a>
          </div>
          <div className="hero__rating">
            <span className="hero__rating-score">4,9</span>
            <div className="hero__rating-detail">
              <span className="hero__rating-stars">★★★★★</span>
              <span className="hero__rating-count">plus de 115 avis Google</span>
            </div>
          </div>
        </div>
      </div>

      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="hero__divider"
        aria-hidden="true"
      >
        <path d={DIVIDER_PATH} fill="var(--cream)" />
      </svg>
    </section>
  );
}
