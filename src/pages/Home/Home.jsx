import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiTruck, FiShield, FiRefreshCw } from 'react-icons/fi';
import HeroSection from '../../components/HeroSection/HeroSection';
import ProductCard from '../../components/ProductCard/ProductCard';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import DealCard from '../../components/DealCard/DealCard';
import ReviewCard from '../../components/ReviewCard/ReviewCard';
import { productsAPI, categoriesAPI } from '../../services/api';
import './Home.css';

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [latest, setLatest] = useState([]);
  const [categories, setCategories] = useState([]);
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [featuredRes, bestRes, latestRes, catRes, dealsRes] = await Promise.all([
          productsAPI.getFeatured(),
          productsAPI.getBestSellers(),
          productsAPI.getLatest(),
          categoriesAPI.getAll(),
          productsAPI.getDeals(),
        ]);
        setFeatured(featuredRes.data);
        setBestSellers(bestRes.data);
        setLatest(latestRes.data);
        setCategories(catRes.data);
        setDeals(dealsRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const reviews = [
    { name: 'Keira Rodriguez', rating: 5, comment: 'My golden retriever absolutely loves the salmon food! His coat is shinier than ever. FocoPet has become our go-to store for all pet needs.' },
    { name: 'Arjun Patel', rating: 5, comment: 'Amazing quality cat food! My cats are healthier and more active. The delivery is always on time and packaging is excellent.' },
    { name: 'Sophia Chen', rating: 4, comment: 'Great variety of bird seeds and accessories. My parakeets love the tropical mix. Would recommend to all bird owners!' },
  ];

  const dealCards = [
    { title: 'Dog Treats & Snacks', discount: 60, image: 'https://images.unsplash.com/photo-1582798358481-d199fb7347bb?w=200' },
    { title: 'Cat Toys & Accessories', discount: 50, image: 'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=200' },
    { title: 'Premium Pet Food', discount: 45, image: 'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=200' },
    { title: 'Grooming Supplies', discount: 63, image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=200' },
  ];

  return (
    <main className="home" id="home-page">
      {/* Hero */}
      <HeroSection />

      {/* Featured Products */}
      <section className="home__section" id="featured-products">
        <div className="container">
          <h2 className="section-title animate-fadeInUp">Featured Products</h2>
          <p className="section-subtitle animate-fadeInUp delay-1">
            Handpicked premium products loved by pet parents worldwide
          </p>
          {loading ? (
            <div className="home__grid">
              {[1,2,3,4].map(i => (
                <div key={i} className="skeleton" style={{ height: 320, borderRadius: 16 }}></div>
              ))}
            </div>
          ) : (
            <div className="home__grid">
              {featured.slice(0, 4).map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          <div className="home__section-cta">
            <Link to="/products" className="btn btn-outline" id="view-all-products">
              View All Products <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Pet Categories */}
      <section className="home__section home__section--alt" id="pet-categories">
        <div className="container">
          <h2 className="section-title">Pet Product Category</h2>
          <p className="section-subtitle">
            Welcome to FocoPet, your ultimate online pet store — more than just a pet food shop, we're your partners in pet parenting
          </p>
          <div className="home__categories-grid">
            {categories.map(cat => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
          <div className="home__section-cta">
            <Link to="/products" className="btn btn-accent" id="see-all-categories">
              See All Categories <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Best Selling Banner */}
      <section className="home__best-selling" id="best-selling-banner">
        <div className="container">
          <div className="home__banner">
            <div className="home__banner-content">
              <span className="home__banner-label">🔥 Best Selling</span>
              <h2 className="home__banner-title">Salmon & Chicken Food</h2>
              <p className="home__banner-text">
                Our top-rated pet food loved by thousands of pets. Premium ingredients, irresistible taste.
              </p>
              <Link to="/products" className="btn btn-secondary">
                Get It Now <FiArrowRight />
              </Link>
            </div>
            <div className="home__banner-image">
              <img
                src="https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=500"
                alt="Best Selling Pet Food"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Deals */}
      <section className="home__section" id="weekly-deals">
        <div className="container">
          <h2 className="section-title">Weekly Special Offers</h2>
          <p className="section-subtitle">Grab these amazing deals before they expire!</p>
          <div className="home__deals-grid">
            {dealCards.map((deal, index) => (
              <DealCard key={index} {...deal} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Products */}
      <section className="home__section home__section--alt" id="latest-products">
        <div className="container">
          <h2 className="section-title">Our Latest Items</h2>
          <p className="section-subtitle">Fresh arrivals for your beloved pets</p>
          <div className="home__grid">
            {latest.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Free Delivery & Trust Banner */}
      <section className="home__trust" id="trust-section">
        <div className="container">
          <div className="home__trust-grid">
            <div className="home__trust-item">
              <FiTruck className="home__trust-icon" />
              <h3>Free Delivery</h3>
              <p>Free shipping on orders over $50</p>
            </div>
            <div className="home__trust-item">
              <FiShield className="home__trust-icon" />
              <h3>Secure Payment</h3>
              <p>100% secure payment methods</p>
            </div>
            <div className="home__trust-item">
              <FiRefreshCw className="home__trust-icon" />
              <h3>Easy Returns</h3>
              <p>30-day hassle-free returns</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="home__section" id="customer-reviews">
        <div className="container">
          <h2 className="section-title">Feedback From Users</h2>
          <p className="section-subtitle">What our happy customers say about us</p>
          <div className="home__reviews-grid">
            {reviews.map((review, i) => (
              <ReviewCard key={i} {...review} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="home__newsletter" id="newsletter">
        <div className="container">
          <div className="home__newsletter-content">
            <h2>🐾 Join the FocoPet Family!</h2>
            <p>Subscribe to get exclusive offers, new arrivals, and pet care tips.</p>
            <form className="home__newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email address" className="input-field" />
              <button className="btn btn-primary" type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
