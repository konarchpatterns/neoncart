import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import ShopHeader from '../components/shop/ShopHeader';
import ShopFilters from '../components/shop/ShopFilters';
import ProductGrid from '../components/shop/ProductGrid';
import ShopFooter from '../components/shop/ShopFooter';

const ShopPage = () => {
    return (
        <div className="shop-page">
            <Navbar />
            <ShopHeader />
            <ShopFilters />
            <ProductGrid />
            <ShopFooter />
        </div>
    );
};

export default ShopPage;
