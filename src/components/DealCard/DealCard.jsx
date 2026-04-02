import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import './DealCard.css';

const dealColors = [
  { bg: 'linear-gradient(135deg, #fff3e0, #ffe0b2)', accent: '#FF9800' },
  { bg: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)', accent: '#4CAF50' },
  { bg: 'linear-gradient(135deg, #e3f2fd, #bbdefb)', accent: '#2196F3' },
  { bg: 'linear-gradient(135deg, #fce4ec, #f8bbd0)', accent: '#E91E63' },
];

export default function DealCard({ title, discount, image, link = '/products', index = 0 }) {
  const color = dealColors[index % dealColors.length];

  return (
    <Link to={link} className="deal-card" style={{ background: color.bg }}>
      <div className="deal-card__content">
        <span className="deal-card__discount" style={{ color: color.accent }}>
          Up to {discount}% OFF
        </span>
        <h3 className="deal-card__title">{title}</h3>
        <span className="deal-card__link" style={{ color: color.accent }}>
          Shop Now <FiArrowRight />
        </span>
      </div>
      {image && (
        <div className="deal-card__image-wrapper">
          <img src={image} alt={title} className="deal-card__image" loading="lazy" />
        </div>
      )}
    </Link>
  );
}
