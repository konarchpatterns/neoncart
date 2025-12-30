import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CollectionsGrid from '../components/CollectionsGrid';
import PromoSection from '../components/PromoSection';
import SpringBanner from '../components/SpringBanner';
import NewSale from '../components/NewSale';
import BlogSection from '../components/BlogSection';
import Footer from '../components/Footer';

const HomePage = () => {
    return (
        <div className="home-page">
            <Navbar />
            <Hero />
            <CollectionsGrid />
            <PromoSection />
            <SpringBanner />
            <NewSale />
            <BlogSection />
            <Footer />
        </div>
    );
};

export default HomePage;
