import { FiStar } from 'react-icons/fi';
import './ReviewCard.css';

export default function ReviewCard({ name, rating, comment, avatar }) {
  return (
    <div className="review-card">
      <div className="review-card__header">
        <div className="review-card__avatar">
          {avatar ? (
            <img src={avatar} alt={name} />
          ) : (
            <span>{name?.charAt(0)?.toUpperCase()}</span>
          )}
        </div>
        <div>
          <h4 className="review-card__name">{name}</h4>
          <div className="review-card__stars">
            {[1, 2, 3, 4, 5].map(star => (
              <FiStar
                key={star}
                className={`review-card__star ${star <= rating ? 'review-card__star--filled' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>
      <p className="review-card__comment">{comment}</p>
    </div>
  );
}
