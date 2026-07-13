import './Ambiance.css';

export default function Ambiance() {
  return (
    <section id="ambiance" className="ambiance">
      <div className="ambiance__inner">
        <div className="ambiance__intro">
          <span className="section-kicker">L'ambiance</span>
          <h2 className="section-title">Salle chaleureuse &amp; terrasse ensoleillée</h2>
          <p className="ambiance__lead">
            Un cadre soigné et décontracté pour un déjeuner entre amis ou un dîner en
            famille.
          </p>
        </div>

        <div className="ambiance__grid">
          <div className="ambiance__photo ambiance__photo--terrasse">
            <img src="/images/amb-terrasse.webp" alt="Terrasse ensoleillée du restaurant" />
          </div>
          <div className="ambiance__photo">
            <img src="/images/amb-salle.webp" alt="Salle intérieure chaleureuse" />
          </div>
          <div className="ambiance__photo">
            <img src="/images/amb-deco.webp" alt="Détail de décoration" />
          </div>
          <div className="ambiance__photo ambiance__photo--table">
            <img src="/images/amb-table.webp" alt="Dressage de table" />
          </div>
        </div>
      </div>
    </section>
  );
}
