import { reviews } from '../data/content';
import './Reviews.css';

export default function Reviews() {
  return (
    <section id="avis" className="reviews">
      <div className="reviews__inner">
        <div className="reviews__intro">
          <span className="reviews__kicker">Ils en parlent</span>
          <h2 className="reviews__title">
            4,9/5 &nbsp;<span className="reviews__stars">★★★★★</span>
          </h2>
          <p className="reviews__lead">Une note portée par plus de 115 avis Google.</p>
        </div>

        <div className="reviews__grid">
          {reviews.map((review) => (
            <figure className="review-card" key={review.author}>
              <span className="review-card__stars">★★★★★</span>
              <blockquote className="review-card__quote">« {review.quote} »</blockquote>
              <figcaption className="review-card__author">— {review.author}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
