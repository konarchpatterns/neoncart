import React, { useState, useEffect } from 'react';
import './PromoSection.css';

const PromoSection = () => {
    // Simple countdown logic
    const [timeLeft, setTimeLeft] = useState({ days: 36, hours: 14, mins: 45, secs: 13 });

    useEffect(() => {
        const timer = setInterval(() => {
            // Just decrementing loosely for demo effect
            setTimeLeft(prev => {
                let { days, hours, mins, secs } = prev;
                secs--;
                if (secs < 0) { secs = 59; mins--; }
                if (mins < 0) { mins = 59; hours--; }
                if (hours < 0) { hours = 23; days--; }
                return { days, hours, mins, secs };
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="promo-section">
            <div className="promo-container">
                {/* Explore Side */}
                <div className="promo-col explore-col">
                    <div className="explore-bg-text">EXPLORE</div>
                    <div className="explore-img">
                        <img src="https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=1000&auto=format&fit=crop" alt="Explore" />
                    </div>
                    <div className="explore-content">
                        <h3>Explore <br /> The Best</h3>
                        <a href="#" className="btn btn-black">VIEW COLLECTION</a>
                    </div>
                </div>

                {/* Sale Timer Side */}
                <div className="promo-col sale-col">
                    <div className="sale-content">
                        <h3>SALE NOW <br /> ON</h3>
                        <div className="timer">
                            <div className="time-box">
                                <span className="num">{timeLeft.days}</span>
                                <span className="label">Days</span>
                            </div>
                            <div className="time-box">
                                <span className="num">{timeLeft.hours}</span>
                                <span className="label">Hrs</span>
                            </div>
                            <div className="time-box">
                                <span className="num">{timeLeft.mins}</span>
                                <span className="label">Mins</span>
                            </div>
                            <div className="time-box">
                                <span className="num">{timeLeft.secs}</span>
                                <span className="label">Secs</span>
                            </div>
                        </div>
                        <a href="#" className="btn">EXPLORE NOW</a>
                    </div>
                    <div className="sale-bg-img">
                        <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" alt="Sale" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PromoSection;
