import { Link } from 'react-router-dom';
import { FiShoppingCart, FiHeart } from 'react-icons/fi';
import { useCartStore } from '../../store';
import { toast } from 'react-toastify';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addToLocalCart } = useCartStore();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToLocalCart(product);
    toast.success(`${product.name} added to cart!`, { autoClose: 2000 });
  };

  const discountPercent = product.discount_price
    ? Math.round((1 - product.discount_price / product.price) * 100)
    : 0;

  return (
    <Link to={`/products/${product.id}`} className="product-card card" id={`product-card-${product.id}`}>
      {/* Image */}
      <div className="product-card__image-wrapper">
        <img
          src={product.image_url || 'https://via.placeholder.com/300x300?text=No+Image'}
          alt={product.name}
          className="product-card__image"
          loading="lazy"
        />
        {discountPercent > 0 && (
          <span className="badge badge-sale product-card__badge">{discountPercent}% OFF</span>
        )}
        {product.is_best_seller && !discountPercent && (
          <span className="badge badge-hot product-card__badge">Best Seller</span>
        )}
        <div className="product-card__actions">
          <button className="product-card__action-btn" onClick={handleAddToCart} title="Add to Cart">
            <FiShoppingCart />
          </button>
          <button className="product-card__action-btn" title="Add to Wishlist" onClick={(e) => e.preventDefault()}>
            <FiHeart />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="product-card__info">
        <span className="product-card__category">{product.category?.name}</span>
        <h3 className="product-card__name">{product.name}</h3>
        <div className="product-card__price-row">
          {product.discount_price ? (
            <>
              <span className="product-card__price">${product.discount_price.toFixed(2)}</span>
              <span className="product-card__original-price">${product.price.toFixed(2)}</span>
            </>
          ) : (
            <span className="product-card__price">${product.price.toFixed(2)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
