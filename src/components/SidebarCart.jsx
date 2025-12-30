import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './SidebarCart.css';

const SidebarCart = () => {
    const { isCartOpen, setIsCartOpen, cartItems, removeItem, cartTotal } = useCart();

    const vat = cartTotal * 0.05;
    const discount = cartTotal * 0.20;
    const finalTotal = cartTotal + vat - discount;

    return (
        <>
            <div
                className={`sidebar-overlay ${isCartOpen ? 'open' : ''}`}
                onClick={() => setIsCartOpen(false)}
            ></div>
            <div className={`sidebar-cart ${isCartOpen ? 'open' : ''}`}>
                <div className="cart-items">
                    {cartItems.map((item, index) => (
                        <div key={`${item.id}-${index}`} className="cart-item">
                            <img src={item.image} alt={item.name} />
                            <div className="item-details">
                                <h4>{item.name}</h4>
                                <p>${item.price.toFixed(2)}</p>
                            </div>
                            <button className="remove-btn" onClick={() => removeItem(item.id)}>
                                <i className="fa-regular fa-trash-can"></i>
                            </button>
                        </div>
                    ))}
                </div>
                <div className="cart-footer">
                    <div className="cart-summary-line">
                        <span>Subtotal:</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="cart-summary-line">
                        <span>Vat 5%:</span>
                        <span>${vat.toFixed(2)}</span>
                    </div>
                    <div className="cart-summary-line">
                        <span>Discount 20%:</span>
                        <span>-${discount.toFixed(2)}</span>
                    </div>
                    <div className="cart-summary-line total">
                        <span>Total:</span>
                        <span>${finalTotal.toFixed(2)}</span>
                    </div>
                    <div className="cart-buttons">
                        <Link to="/cart" className="btn-cart" onClick={() => setIsCartOpen(false)}>VIEW CART</Link>
                        <Link to="/checkout" className="btn-checkout" onClick={() => setIsCartOpen(false)}>CHECKOUT</Link>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SidebarCart;
