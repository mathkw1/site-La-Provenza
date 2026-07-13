import { specialties } from '../data/content';
import './Menu.css';

export default function Menu() {
  return (
    <section id="carte" className="menu">
      <div className="menu__inner">
        <div className="menu__intro">
          <span className="section-kicker">La carte</span>
          <h2 className="section-title">Nos spécialités signature</h2>
          <p className="menu__lead">
            Une sélection de plats qui font notre réputation — entre Italie et Provence.
          </p>
        </div>

        <div className="menu__grid">
          {specialties.map((dish) => (
            <article className="dish-card" key={dish.slot}>
              <div className="dish-card__media">
                <img src={`/images/${dish.slot}.webp`} alt={dish.alt} />
                <span className="dish-card__tag">{dish.tag}</span>
              </div>
              <div className="dish-card__body">
                <h3 className="dish-card__name">{dish.name}</h3>
                <p className="dish-card__desc">{dish.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="menu__cta">
          <a href="#reserver" className="btn btn--primary">
            Réserver pour goûter
          </a>
        </div>
      </div>
    </section>
  );
}
