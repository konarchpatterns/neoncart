import React from 'react';
import './shop.css';

const ShopFilters = () => {
    const filters = ['Gender', 'Color', 'Size', 'Price', 'Activity', 'Best For', 'Model', 'Patterns'];

    return (
        <div className="shop-filters-bar">
            <div className="filter-left">
                {filters.map((filter) => (
                    <div key={filter} className="filter-dropdown">
                        <button className="filter-btn">
                            {filter} <span>▼</span>
                        </button>
                    </div>
                ))}
            </div>
            <div className="filter-right">
                <button className="filter-btn">
                    Sort by: Popularity <span>▼</span>
                </button>
            </div>
        </div>
    );
};

export default ShopFilters;
