import { CUSTOMER_REVIEWS, CUSTOMER_REVIEWS_SOURCE } from "@/lib/customer-reviews";
import ReviewsBackgroundVideo from "@/components/reviews-background-video";
import "./customer-reviews.css";

export default function CustomerReviews() {
  return (
    <section className="customer-reviews" aria-labelledby="customer-reviews-title">
      <ReviewsBackgroundVideo />
      <div className="customer-reviews-heading">
        <div>
          <span className="eyebrow">ULASAN PELANGGAN</span>
          <h2 id="customer-reviews-title">
            Kata mereka<br />
            <em>tentang Ana.</em>
          </h2>
        </div>
        <div className="customer-reviews-intro">
          <p>Cerita kecil dari pelanggan Ana Saltbread.</p>
          <a href={CUSTOMER_REVIEWS_SOURCE.url} className="text-link" target="_blank" rel="noopener noreferrer">
            Lihat ulasan di Google Maps
          </a>
        </div>
      </div>
      <ul className="customer-reviews-list" aria-label="Tiga kutipan ulasan pilihan dari outlet Juanda" tabIndex={0}>
        {CUSTOMER_REVIEWS.map((review) => (
          <li key={review.name} className="customer-review">
            <figure>
              <div className="customer-review-rating" aria-label={`${review.rating} dari 5 bintang`}>
                <span aria-hidden="true">{review.rating}/5</span>
              </div>
              <blockquote><p>“{review.quote}”</p></blockquote>
              <figcaption>
                <cite>{review.name}</cite>
                <span>{CUSTOMER_REVIEWS_SOURCE.outlet}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className="customer-reviews-note">Kutipan pilihan dari ulasan Google Maps · Juanda, Pontianak</p>
    </section>
  );
}
