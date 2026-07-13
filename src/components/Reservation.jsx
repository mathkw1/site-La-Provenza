import './Reservation.css';

export default function Reservation() {
  return (
    <section id="reserver" className="reservation">
      <div className="reservation__panel">
        <div className="reservation__blob" />
        <div className="reservation__grid">
          <div>
            <span className="reservation__kicker">Envie de nous rejoindre ?</span>
            <h2 className="reservation__title">Réservez votre table</h2>
            <p className="reservation__lead">
              Un moment convivial vous attend, en salle ou en terrasse. Appelez-nous ou
              passez nous voir au 8 rue Pontis.
            </p>
            <div className="reservation__actions">
              <a href="tel:+33674202926" className="btn reservation__call">
                ☎ Appeler le restaurant
              </a>
              <a
                href="https://instagram.com/laprovenza13300"
                className="btn reservation__insta"
              >
                @laprovenza13300
              </a>
            </div>
          </div>
          <div className="reservation__hours">
            <h3>Horaires d'ouverture</h3>
            <ul>
              <li>
                <span>Lun · Mar · Jeu · Ven · Sam</span>
                <span className="reservation__hours-value">11h45 – 14h</span>
              </li>
              <li>
                <span>Jeu · Ven · Sam (soir)</span>
                <span className="reservation__hours-value">18h45 – 22h</span>
              </li>
              <li className="reservation__hours-closed">
                <span>Mercredi &amp; dim. midi</span>
                <span>Fermé</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
