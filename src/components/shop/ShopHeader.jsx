import React from 'react';
import './shop.css';

const ShopHeader = () => {
    const categories = [
        {
            name: 'Women',
            count: '5',
            image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop',
            discount: '50% FLAT'
        },
        {
            name: 'Bags',
            count: '5',
            image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=400&fit=crop',
            discount: '50% FLAT'
        },
        {
            name: 'Mens',
            count: '5',
            image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop',
            discount: '50% FLAT'
        },
        {
            name: 'Kids',
            count: '5',
            image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=400&h=400&fit=crop',
            discount: '50% FLAT'
        },
    ];

    return (
        <div className="shop-header-categories">
            {categories.map((cat, index) => (
                <div key={index} className="category-item">
                    <div className="category-circle-thumb">
                        <img src={cat.image} alt={cat.name} />
                        <div className="cat-badge">
                            <span>{cat.discount.split(' ')[0]}</span>
                            <small>{cat.discount.split(' ')[1]}</small>
                        </div>
                        <div className="cat-overlay">
                            <i className="fa-solid fa-arrow-right"></i>
                        </div>
                    </div>
                    <div className="category-details">
                        <div className="category-name">{cat.name}</div>
                        <div className="category-count">{cat.count} ITEMS</div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ShopHeader;
