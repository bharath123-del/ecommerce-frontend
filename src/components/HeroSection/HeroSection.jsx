import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero" id="hero-section">
      <div className="hero__container container">
        {/* Left - Image Side */}
        <div className="hero__image-side">
          <div className="hero__bg-circle"></div>
          <img
            src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600"
            alt="Happy golden retriever"
            className="hero__main-image"
          />
          <img
            src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300"
            alt="Cute cat"
            className="hero__secondary-image"
          />
          <div className="hero__floating-badge hero__floating-badge--1">
            🐾 100% Natural
          </div>
          <div className="hero__floating-badge hero__floating-badge--2">
            ⭐ Premium Quality
          </div>
        </div>

        {/* Right - Text Side */}
        <div className="hero__text-side">
          <h1 className="hero__title">
            Quality pet{' '}
            <br />
            food <span className="cursive-highlight">ensures</span>
            <br />
            pet well-being
          </h1>
          <p className="hero__description">
            Welcome to FocoPet, your ultimate online pet store! We're more than just an online pet food shop — we're your partners in pet parenting.
          </p>
          <Link to="/products" className="btn btn-primary btn-lg hero__cta" id="hero-cta">
            Get Started <FiArrowRight />
          </Link>

          {/* Stats */}
          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-number">500+</span>
              <span className="hero__stat-label">Products</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <span className="hero__stat-number">10K+</span>
              <span className="hero__stat-label">Happy Pets</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <span className="hero__stat-number">4.9</span>
              <span className="hero__stat-label">Rating</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative paw prints */}
      <div className="hero__paws">
        <span className="hero__paw hero__paw--1">🐾</span>
        <span className="hero__paw hero__paw--2">🐾</span>
        <span className="hero__paw hero__paw--3">🐾</span>
      </div>
    </section>
  );
}
