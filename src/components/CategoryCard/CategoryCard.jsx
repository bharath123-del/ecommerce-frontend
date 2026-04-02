import { Link } from 'react-router-dom';
import './CategoryCard.css';

export default function CategoryCard({ category }) {
  return (
    <Link to={`/products?category=${category.slug}`} className="category-card" id={`category-${category.slug}`}>
      <div className="category-card__image-wrapper">
        <img
          src={category.image_url || 'https://via.placeholder.com/200x200?text=No+Image'}
          alt={category.name}
          className="category-card__image"
          loading="lazy"
        />
      </div>
      <h3 className="category-card__name">{category.name}</h3>
    </Link>
  );
}
