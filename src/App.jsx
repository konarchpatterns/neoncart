import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import './App.css';

import { CartProvider } from './context/CartContext';
import SidebarCart from './components/SidebarCart';
import CartPage from './pages/CartPage';

function App() {
  return (
    <CartProvider>
      <Router>
        <SidebarCart />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
