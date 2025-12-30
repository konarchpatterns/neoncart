import React from 'react';
import './shop.css';

const ShopFooter = () => {
    return (
        <div className="shop-footer">
            <div className="shop-newsletter-banner">
                <div className="shop-newsletter-content">
                    <h2>GET DISCOUNT 30% OFF</h2>
                    <p>Subscribe to our newsletter to receive news on updates</p>
                    <div className="shop-input-group">
                        <input type="email" placeholder="Your Email Address" />
                        <button>Subscribe</button>
                    </div>
                </div>
            </div>

            <div className="shop-instagram">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="insta-item">
                        <div style={{
                            width: '100%',
                            height: '100%',
                            minHeight: '200px',
                            backgroundColor: i % 2 === 0 ? '#333' : '#444',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#555'
                        }}>
                            Instagram {i}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ShopFooter;
