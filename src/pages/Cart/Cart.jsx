import { Link } from 'react-router-dom';
import { FiTrash2, FiMinus, FiPlus, FiArrowLeft, FiShoppingBag } from 'react-icons/fi';
import { useCartStore } from '../../store';
import './Cart.css';

export default function Cart() {
  const { items, total, removeFromLocalCart, updateLocalQuantity } = useCartStore();

  if (items.length === 0) {
    return (
      <main className="cart-page" id="cart-page">
        <div className="container">
          <div className="cart-page__empty">
            <FiShoppingBag className="cart-page__empty-icon" />
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added anything to your cart yet.</p>
            <Link to="/products" className="btn btn-primary">
              Start Shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page" id="cart-page">
      <div className="container">
        <Link to="/products" className="cart-page__back">
          <FiArrowLeft /> Continue Shopping
        </Link>

        <h1 className="cart-page__title">Shopping Cart</h1>

        <div className="cart-page__layout">
          {/* Cart Items */}
          <div className="cart-page__items">
            {items.map(item => (
              <div key={item.id} className="cart-page__item" id={`cart-item-${item.product_id}`}>
                <Link to={`/products/${item.product_id}`} className="cart-page__item-image">
                  <img src={item.product?.image_url || 'https://via.placeholder.com/120'} alt={item.product?.name} />
                </Link>
                <div className="cart-page__item-info">
                  <Link to={`/products/${item.product_id}`}>
                    <h3 className="cart-page__item-name">{item.product?.name}</h3>
                  </Link>
                  <span className="cart-page__item-category">{item.product?.category?.name}</span>
                  <div className="cart-page__item-price">
                    ${(item.product?.discount_price || item.product?.price || 0).toFixed(2)}
                  </div>
                </div>
                <div className="cart-page__item-actions">
                  <div className="cart-page__quantity">
                    <button onClick={() => updateLocalQuantity(item.product_id, item.quantity - 1)}>
                      <FiMinus />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateLocalQuantity(item.product_id, item.quantity + 1)}>
                      <FiPlus />
                    </button>
                  </div>
                  <div className="cart-page__item-total">
                    ${((item.product?.discount_price || item.product?.price || 0) * item.quantity).toFixed(2)}
                  </div>
                  <button
                    className="cart-page__remove"
                    onClick={() => removeFromLocalCart(item.product_id)}
                    title="Remove"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="cart-page__summary">
            <h3>Order Summary</h3>
            <div className="cart-page__summary-row">
              <span>Subtotal ({items.length} items)</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="cart-page__summary-row">
              <span>Shipping</span>
              <span className="cart-page__summary-free">FREE</span>
            </div>
            <div className="cart-page__summary-divider"></div>
            <div className="cart-page__summary-row cart-page__summary-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <Link to="/login" className="btn btn-primary btn-lg cart-page__checkout" id="checkout-btn">
              Proceed to Checkout
            </Link>
            <p className="cart-page__summary-note">🛡️ Secure checkout • 30-day returns</p>
          </div>
        </div>
      </div>
    </main>
  );
}
