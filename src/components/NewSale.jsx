import React, { useState } from 'react';
import './NewSale.css';

const products = [
    { id: 1, category: "men", name: "Stylish Gadgets", price: "$299", oldPrice: "$399", img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=500", badge: "NEW" },
    { id: 2, category: "women", name: "Summer Bag", price: "$120", oldPrice: "", img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500", badge: "HOT" },
    { id: 3, category: "accessories", name: "Casual Shoes", price: "$85", oldPrice: "$100", img: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500", badge: "-20%" },
    { id: 4, category: "men", name: "Winter Jacket", price: "$150", oldPrice: "$200", img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500", badge: "" },
    { id: 5, category: "gadgets", name: "Leather Watch", price: "$210", oldPrice: "", img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500", badge: "NEW" },
    { id: 6, category: "women", name: "Yellow Trousers", price: "$45", oldPrice: "$60", img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500", badge: "" },
];

const NewSale = () => {
    const [activeTab, setActiveTab] = useState("all");

    const filteredProducts = activeTab === "all"
        ? products
        : products.filter(p => p.category === activeTab);

    return (
        <section className="new-sale section-padding" id="shop">
            <div className="container">
                <div className="text-center">
                    <span className="section-subtitle">UP TO 70% OFF</span>
                    <h2 className="section-title">New Sale</h2>
                </div>

                <div className="sale-tabs">
                    {['all', 'men', 'women', 'accessories', 'gadgets'].map(tab => (
                        <button
                            key={tab}
                            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab.toUpperCase()}
                        </button>
                    ))}
                </div>

                <div className="product-grid">
                    {filteredProducts.map(product => (
                        <div key={product.id} className="product-card">
                            <div className="product-img">
                                <img src={product.img} alt={product.name} />
                                {product.badge && <span className={`badge badge-${product.badge.toLowerCase().replace('%', '')}`}>{product.badge}</span>}
                                <div className="product-actions">
                                    <button><i className="fa-regular fa-heart"></i></button>
                                    <button><i className="fa-solid fa-cart-plus"></i></button>
                                    <button><i className="fa-regular fa-eye"></i></button>
                                </div>
                            </div>
                            <div className="product-info">
                                <h3>{product.name}</h3>
                                <div className="price">
                                    <span className="current">{product.price}</span>
                                    {product.oldPrice && <span className="old">{product.oldPrice}</span>}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center" style={{ marginTop: '50px' }}>
                    <a href="#" className="btn btn-outline" style={{ padding: '12px 40px' }}>VIEW ALL</a>
                </div>
            </div>
        </section>
    );
};

export default NewSale;
