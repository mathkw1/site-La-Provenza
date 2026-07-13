import { navLinks } from '../data/content';
import './Footer.css';

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer__grid">
        <div>
          <span className="footer__kicker">ristorante &amp; bistrot</span>
          <div className="footer__name">Là Provenza</div>
          <p className="footer__desc">
            Cuisine italo-provençale faite maison, dans une ambiance familiale et
            chaleureuse.
          </p>
          <a href="https://instagram.com/laprovenza13300" className="footer__insta">
            <span className="footer__insta-icon">◎</span>
            @laprovenza13300
          </a>
        </div>

        <div>
          <h4 className="footer__heading">Nous trouver</h4>
          <p className="footer__address">
            8 rue Pontis
            <br />
            13300 Salon-de-Provence
            <br />
            <span className="footer__muted">Centre-ville · parking à proximité</span>
          </p>
          <div className="footer__map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2887.2832444067335!2d5.0966192999999995!3d43.642275!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12c9ffe0aab76669%3A0x2ef791d2aa9570c6!2sL%C3%A0%20Provenza!5e0!3m2!1sfr!2sfr!4v1783615379039!5m2!1sfr!2sfr"
              title="Là Provenza sur Google Maps"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            ></iframe>
          </div>
        </div>

        <div>
          <h4 className="footer__heading">Horaires</h4>
          <ul className="footer__hours">
            <li>Déjeuner : Lu · Ma · Je · Ve · Sa</li>
            <li className="footer__muted-item">11h45 – 14h</li>
            <li className="footer__spaced">Dîner : Je · Ve · Sa</li>
            <li className="footer__muted-item">18h45 – 22h</li>
            <li className="footer__spaced footer__muted-item">Fermé mercredi &amp; dim. midi</li>
          </ul>
        </div>

        <div>
          <h4 className="footer__heading">Liens rapides</h4>
          <ul className="footer__links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
            <li>
              <a href="#reserver" className="footer__links-cta">
                Réserver une table
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© 2026 Là Provenza — Salon-de-Provence</span>
        <span>Cuisine faite maison · 4,9/5 sur 115+ avis Google</span>
      </div>
    </footer>
  );
}
