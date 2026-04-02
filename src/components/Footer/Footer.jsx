import { Link } from 'react-router-dom';
import { MdPets } from 'react-icons/md';
import { FiMail, FiPhone, FiMapPin, FiInstagram, FiFacebook, FiTwitter } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer__container container">
        {/* Brand */}
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <MdPets className="footer__logo-icon" />
            <span>FocoPet</span>
          </Link>
          <p className="footer__tagline">
            Quality pet food ensures pet well-being. Your trusted partner in pet parenting since 2024.
          </p>
          <div className="footer__socials">
            <a href="#" className="footer__social" aria-label="Instagram"><FiInstagram /></a>
            <a href="#" className="footer__social" aria-label="Facebook"><FiFacebook /></a>
            <a href="#" className="footer__social" aria-label="Twitter"><FiTwitter /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer__section">
          <h4 className="footer__section-title">Quick Links</h4>
          <Link to="/products" className="footer__link">All Products</Link>
          <Link to="/products?category=dog" className="footer__link">Dog Food</Link>
          <Link to="/products?category=cat" className="footer__link">Cat Food</Link>
          <Link to="/products?deals=true" className="footer__link">Deals & Offers</Link>
        </div>

        {/* Customer Service */}
        <div className="footer__section">
          <h4 className="footer__section-title">Customer Service</h4>
          <Link to="/cart" className="footer__link">My Cart</Link>
          <Link to="/profile" className="footer__link">My Orders</Link>
          <a href="#" className="footer__link">Shipping Policy</a>
          <a href="#" className="footer__link">Return Policy</a>
        </div>

        {/* Contact */}
        <div className="footer__section">
          <h4 className="footer__section-title">Contact Us</h4>
          <div className="footer__contact">
            <FiMail /> support@focopet.com
          </div>
          <div className="footer__contact">
            <FiPhone /> +91 98765 43210
          </div>
          <div className="footer__contact">
            <FiMapPin /> Mumbai, India
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer__bottom">
        <div className="container">
          <p>© 2026 FocoPet. All rights reserved. Made with 🐾 for pet lovers.</p>
        </div>
      </div>
    </footer>
  );
}
