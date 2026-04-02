import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiShoppingCart, FiUser, FiHeart, FiMenu, FiX, FiLogOut } from 'react-icons/fi';
import { MdPets } from 'react-icons/md';
import { useAuthStore, useCartStore } from '../../store';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { isAuthenticated, user, logout } = useAuthStore();
  const { itemCount } = useCartStore();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setMenuOpen(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar__container container">
        {/* Logo */}
        <Link to="/" className="navbar__logo" id="navbar-logo">
          <MdPets className="navbar__logo-icon" />
          <span className="navbar__logo-text">FocoPet</span>
        </Link>

        {/* Search Bar */}
        <form className="navbar__search" onSubmit={handleSearch} id="navbar-search">
          <FiSearch className="navbar__search-icon" />
          <input
            type="text"
            placeholder="Search for pet food, toys, accessories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="navbar__search-input"
            id="search-input"
          />
        </form>

        {/* Nav Links */}
        <div className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          <Link to="/products" className="navbar__link" onClick={() => setMenuOpen(false)}>Shop</Link>
          <Link to="/products?deals=true" className="navbar__link" onClick={() => setMenuOpen(false)}>Deals</Link>

          {isAuthenticated ? (
            <>
              <Link to="/wishlist" className="navbar__icon-link" title="Wishlist" onClick={() => setMenuOpen(false)}>
                <FiHeart />
              </Link>
              <Link to="/cart" className="navbar__icon-link navbar__cart" title="Cart" id="navbar-cart" onClick={() => setMenuOpen(false)}>
                <FiShoppingCart />
                {itemCount > 0 && <span className="navbar__cart-badge">{itemCount}</span>}
              </Link>
              <div className="navbar__user-menu">
                <button className="navbar__icon-link navbar__user-btn">
                  <FiUser />
                  <span className="navbar__user-name">{user?.name?.split(' ')[0]}</span>
                </button>
                <div className="navbar__dropdown">
                  <Link to="/profile" className="navbar__dropdown-item" onClick={() => setMenuOpen(false)}>My Orders</Link>
                  <button className="navbar__dropdown-item" onClick={handleLogout}>
                    <FiLogOut /> Logout
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              <Link to="/cart" className="navbar__icon-link navbar__cart" title="Cart" id="navbar-cart" onClick={() => setMenuOpen(false)}>
                <FiShoppingCart />
                {itemCount > 0 && <span className="navbar__cart-badge">{itemCount}</span>}
              </Link>
              <Link to="/login" className="btn btn-primary btn-sm" id="navbar-login" onClick={() => setMenuOpen(false)}>
                Sign In
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button className="navbar__menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" id="menu-toggle">
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </nav>
  );
}
