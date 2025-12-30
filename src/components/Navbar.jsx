import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { toggleCart, cartItems } = useCart();
  const location = useLocation();

  const isCartPage = location.pathname === '/cart';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''} ${isCartPage ? 'navbar-cart-page' : ''}`}>
      <div className="container navbar-container">
        <div className="logo">
          <a href="/">Neon<span>Cart</span></a>
        </div>

        <nav className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <ul>
            <li><Link to="/" className="active">Home</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><a href="#collection">Collection</a></li>
            <li><a href="#blog">Blog</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <button className="close-menu" onClick={() => setMobileMenuOpen(false)}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </nav>

        <div className="nav-icons">
          <a href="#" className="icon-search"><i className="fa-solid fa-magnifying-glass"></i></a>
          <a href="#" className="icon-user"><i className="fa-regular fa-user"></i></a>
          <a href="#" className="icon-wishlist"><i className="fa-regular fa-heart"></i></a>
          <a href="#" className="icon-cart" onClick={(e) => { e.preventDefault(); toggleCart(); }}>
            <i className="fa-solid fa-bag-shopping"></i>
            <span className="badge">{cartItems.length}</span>
          </a>
          <button className="hamburger" onClick={() => setMobileMenuOpen(true)}>
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>
      </div>
    </header >
  );
};

export default Navbar;
