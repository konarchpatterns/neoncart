import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-col about-col">
                        <div className="logo footer-logo">
                            <a href="/">Neon<span>Cart</span></a>
                        </div>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                        <div className="contact-info">
                            <p><i className="fa-solid fa-location-dot"></i> 123 Street Name, City, US</p>
                            <p><i className="fa-solid fa-envelope"></i> mail@example.com</p>
                            <p><i className="fa-solid fa-phone"></i> +1 234 567 890</p>
                        </div>
                    </div>

                    <div className="footer-col products-col">
                        <h4>Hot Products</h4>
                        <ul>
                            <li>
                                <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100" alt="Product" />
                                <div className="fp-info">
                                    <a href="#">Nike Sports Shoe</a>
                                    <span>$150</span>
                                </div>
                            </li>
                            <li>
                                <img src="https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=100" alt="Product" />
                                <div className="fp-info">
                                    <a href="#">Leather Watch</a>
                                    <span>$210</span>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-col products-col">
                        <h4>Sale Products</h4>
                        <ul>
                            <li>
                                <img src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=100" alt="Product" />
                                <div className="fp-info">
                                    <a href="#">Summer Bag</a>
                                    <span>$120</span>
                                </div>
                            </li>
                            <li>
                                <img src="https://images.unsplash.com/photo-1591561954557-26941169b49e?w=100" alt="Product" />
                                <div className="fp-info">
                                    <a href="#">Stylish Gadget</a>
                                    <span>$299</span>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-col newsletter-col">
                        <h4>Newsletter</h4>
                        <p>Subscribe to our newsletter for latest updates and offers.</p>
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <input type="email" placeholder="Your Email Address" />
                            <button type="submit"><i className="fa-solid fa-paper-plane"></i></button>
                        </form>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2025 NeonCart. All Rights Reserved.</p>
                    <div className="social-icons">
                        <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                        <a href="#"><i className="fa-brands fa-twitter"></i></a>
                        <a href="#"><i className="fa-brands fa-instagram"></i></a>
                        <a href="#"><i className="fa-brands fa-behance"></i></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
