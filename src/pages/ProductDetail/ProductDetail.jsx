import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiMinus, FiPlus, FiArrowLeft, FiStar } from 'react-icons/fi';
import { useCartStore } from '../../store';
import { productsAPI, reviewsAPI } from '../../services/api';
import ProductCard from '../../components/ProductCard/ProductCard';
import { toast } from 'react-toastify';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [related, setRelated] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addToLocalCart } = useCartStore();

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    setQuantity(1);

    productsAPI.getById(id)
      .then(res => {
        setProduct(res.data);
        // Fetch related products from same category
        return productsAPI.getAll({ category: res.data.category?.slug, limit: 4 });
      })
      .then(res => {
        setRelated(res.data.products.filter(p => p.id !== parseInt(id)));
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));

    reviewsAPI.get(id).then(res => setReviews(res.data)).catch(() => {});
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToLocalCart(product, quantity);
      toast.success(`${product.name} added to cart!`);
    }
  };

  const discountPercent = product?.discount_price
    ? Math.round((1 - product.discount_price / product.price) * 100)
    : 0;

  if (loading) {
    return (
      <main className="product-detail" id="product-detail-page">
        <div className="container">
          <div className="product-detail__loading">
            <div className="skeleton" style={{ height: 400, borderRadius: 16 }}></div>
            <div>
              <div className="skeleton" style={{ height: 40, width: '60%', marginBottom: 16 }}></div>
              <div className="skeleton" style={{ height: 20, width: '40%', marginBottom: 24 }}></div>
              <div className="skeleton" style={{ height: 100, marginBottom: 24 }}></div>
              <div className="skeleton" style={{ height: 50, width: '50%' }}></div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="product-detail">
        <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
          <h2>Product not found</h2>
          <Link to="/products" className="btn btn-primary" style={{ marginTop: 20 }}>Back to Shop</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="product-detail" id="product-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <Link to="/products" className="product-detail__back">
          <FiArrowLeft /> Back to Shop
        </Link>

        {/* Product Layout */}
        <div className="product-detail__layout">
          {/* Image */}
          <div className="product-detail__image-section">
            <div className="product-detail__image-wrapper">
              {discountPercent > 0 && (
                <span className="badge badge-sale product-detail__badge">{discountPercent}% OFF</span>
              )}
              <img
                src={product.image_url || 'https://via.placeholder.com/600x600'}
                alt={product.name}
                className="product-detail__image"
              />
            </div>
          </div>

          {/* Info */}
          <div className="product-detail__info">
            <span className="product-detail__category">{product.category?.name}</span>
            <h1 className="product-detail__name">{product.name}</h1>

            {/* Rating */}
            <div className="product-detail__rating">
              <div className="product-detail__stars">
                {[1,2,3,4,5].map(s => (
                  <FiStar key={s} className={`product-detail__star ${s <= 4 ? 'product-detail__star--filled' : ''}`} />
                ))}
              </div>
              <span>({reviews.length} reviews)</span>
            </div>

            {/* Price */}
            <div className="product-detail__price-section">
              {product.discount_price ? (
                <>
                  <span className="product-detail__price">${product.discount_price.toFixed(2)}</span>
                  <span className="product-detail__original-price">${product.price.toFixed(2)}</span>
                  <span className="badge badge-sale">Save ${(product.price - product.discount_price).toFixed(2)}</span>
                </>
              ) : (
                <span className="product-detail__price">${product.price.toFixed(2)}</span>
              )}
            </div>

            {/* Description */}
            <p className="product-detail__description">{product.description}</p>

            {/* Stock */}
            <div className="product-detail__stock">
              {product.stock > 0 ? (
                <span className="product-detail__stock--in">✓ In Stock ({product.stock} available)</span>
              ) : (
                <span className="product-detail__stock--out">✕ Out of Stock</span>
              )}
            </div>

            {/* Quantity & Actions */}
            <div className="product-detail__actions">
              <div className="product-detail__quantity">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="product-detail__qty-btn">
                  <FiMinus />
                </button>
                <span className="product-detail__qty-value">{quantity}</span>
                <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="product-detail__qty-btn">
                  <FiPlus />
                </button>
              </div>
              <button className="btn btn-primary btn-lg" onClick={handleAddToCart} disabled={product.stock === 0} id="add-to-cart-btn">
                <FiShoppingCart /> Add to Cart
              </button>
              <button className="btn btn-outline" title="Add to Wishlist">
                <FiHeart />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="product-detail__badges">
              <span>🚚 Free Delivery Over $50</span>
              <span>🔄 30-Day Returns</span>
              <span>🛡️ Quality Guaranteed</span>
            </div>
          </div>
        </div>

        {/* Reviews */}
        {reviews.length > 0 && (
          <section className="product-detail__reviews" id="product-reviews">
            <h2 className="section-title" style={{ textAlign: 'left' }}>Customer Reviews</h2>
            <div className="product-detail__reviews-list">
              {reviews.map(review => (
                <div key={review.id} className="product-detail__review-item">
                  <div className="product-detail__review-header">
                    <div className="product-detail__review-avatar">
                      {review.user_name?.charAt(0)}
                    </div>
                    <div>
                      <strong>{review.user_name}</strong>
                      <div className="product-detail__stars" style={{ marginTop: 2 }}>
                        {[1,2,3,4,5].map(s => (
                          <FiStar key={s} className={`product-detail__star ${s <= review.rating ? 'product-detail__star--filled' : ''}`} style={{ fontSize: '0.75rem' }} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p>{review.comment}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Products */}
        {related.length > 0 && (
          <section className="product-detail__related" id="related-products">
            <h2 className="section-title">You May Also Like</h2>
            <div className="product-detail__related-grid">
              {related.slice(0, 4).map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
