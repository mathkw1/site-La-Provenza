import './Story.css';

export default function Story() {
  return (
    <section id="histoire" className="story">
      <div className="story__grid">
        <div>
          <span className="section-kicker">Notre histoire</span>
          <h2 className="section-title">Deux terroirs, une même passion du fait-maison</h2>
          <p className="story__text">
            Là Provenza est né de l'envie de réunir dans une même assiette la générosité
            de la cuisine italienne et le soleil des recettes provençales. Ici, tout est
            préparé maison, avec des produits choisis et beaucoup d'amour.
          </p>
          <p className="story__text">
            On vous accueille comme à la maison, en salle ou sur la terrasse aux beaux
            jours, dans une ambiance décontractée et conviviale. Un lieu simple et
            chaleureux, à deux pas du centre-ville.
          </p>
          <div className="story__stats">
            <div>
              <div className="story__stat-value">100%</div>
              <div className="story__stat-label">fait maison</div>
            </div>
            <div>
              <div className="story__stat-value">4,9/5</div>
              <div className="story__stat-label">115+ avis Google</div>
            </div>
            <div>
              <div className="story__stat-value">☀ terrasse</div>
              <div className="story__stat-label">aux beaux jours</div>
            </div>
          </div>
        </div>
        <div className="story__images">
          <div className="story__image-main">
            <img src="/images/histoire-chef.webp" alt="Le chef en cuisine chez Là Provenza" />
          </div>
          <div className="story__image-detail">
            <img src="/images/histoire-detail.webp" alt="Détail d'un plat signature" />
          </div>
        </div>
      </div>
    </section>
  );
}
