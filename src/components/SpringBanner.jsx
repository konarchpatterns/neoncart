import React, { useRef, useEffect } from 'react';
import './SpringBanner.css';

const SpringBanner = () => {
    const bannerRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (bannerRef.current) {
                const scrolled = window.scrollY;
                // Adjust offset based on position of section
                const offset = bannerRef.current.offsetTop;
                const speed = 0.4;
                const yPos = (scrolled - offset) * speed;
                bannerRef.current.style.backgroundPositionY = `${yPos}px`;
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section className="spring-banner">
            <div
                className="spring-bg"
                ref={bannerRef}
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=2070&auto=format&fit=crop')" }}
            ></div>
            <div className="container spring-content">
                <span className="subtitle">SPORTS SHOE</span>
                <h2>SPRING COLLECTION <br /> RELEASE</h2>
                <a href="#" className="btn btn-black">VIEW COLLECTION</a>
            </div>
        </section>
    );
};

export default SpringBanner;
