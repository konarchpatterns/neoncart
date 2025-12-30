import React, { useEffect, useRef } from 'react';
import './Hero.css';

const Hero = () => {
    const parallaxRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (parallaxRef.current) {
                const scrolled = window.scrollY;
                // Simple parallax effect
                parallaxRef.current.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section className="hero" id="home">
            <div className="hero-bg-wrapper">
                <div
                    className="hero-bg"
                    ref={parallaxRef}
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=2074&auto=format&fit=crop')" }}
                ></div>
            </div>
            <div className="container">
                <div className="hero-content">
                    <span className="hero-subtitle">NEW SPRING</span>
                    <h1 className="hero-title">Arrivals Sale</h1>
                    <p className="hero-desc">Discover the latest trends in fashion with our exclusive spring collection.</p>
                    <div className="hero-btns">
                        <a href="#shop" className="btn">SHOP NOW</a>
                        <div className="pagination">
                            <span className="dot active"></span>
                            <span className="dot"></span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
