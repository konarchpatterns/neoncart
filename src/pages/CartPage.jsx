import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import './CartPage.css';

const CartPage = () => {
    const { cartItems, removeItem, cartTotal } = useCart();

    return (
        <>
            <Navbar />
            <div className="cart-header">
                <h1>Cart Page</h1>
                <div className="breadcrumbs">
                    <span>Home</span> | <span>Shop</span> | <span>Shopping Cart</span>
                </div>
            </div>

            <div className="container cart-section">
                {cartItems.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '50px' }}>
                        <h2>Your cart is empty</h2>
                        <a href="/shop" style={{ textDecoration: 'underline', color: '#000' }}>Continue Shopping</a>
                    </div>
                ) : (
                    <>
                        <table className="cart-table">
                            <thead>
                                <tr>
                                    <th>Product Name</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Total Price</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cartItems.map((item) => (
                                    <tr key={item.id}>
                                        <td>
                                            <div className="cart-product">
                                                <button className="cart-remove" onClick={() => removeItem(item.id)}>×</button>
                                                <img src={item.image} alt={item.name} />
                                                <div>
                                                    <strong>{item.name}</strong>
                                                    <div style={{ fontSize: '12px', color: '#00ACFF' }}>Clothes</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>${item.price.toFixed(2)}</td>
                                        <td>
                                            <div className="cart-qty-box">
                                                <button>-</button>
                                                <input type="text" value={item.quantity} readOnly />
                                                <button>+</button>
                                            </div>
                                        </td>
                                        <td className="green-text">
                                            <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="cart-actions">
                            <div className="coupon-area">
                                <input type="text" placeholder="Coupon Code" />
                                <button className="btn-apply">APPLY COUPON</button>
                            </div>
                            <button className="btn-update">UPDATE CART</button>
                        </div>

                        <div className="cart-totals-container">
                            <div className="cart-totals">
                                <h3>Cart Total</h3>
                                <div className="cart-total-row">
                                    <span>Subtotal</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className="cart-total-row">
                                    <span>Total</span>
                                    <span className="green-text">${cartTotal.toFixed(2)}</span>
                                </div>
                                <button className="btn-checkout-page">PROCEED TO CHECKOUT</button>
                            </div>
                        </div>
                    </>
                )}
            </div>
            <Footer />
        </>
    );
};

export default CartPage;
