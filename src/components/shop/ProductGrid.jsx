import React from 'react';
import './shop.css';

const products = [
    {
        id: 1,
        name: "Striped slides with jute",
        price: "$200.00",
        category: "SHOES",
        img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&auto=format&fit=crop",
        badge: "NEW"
    },
    {
        id: 2,
        name: "Linen dress",
        price: "$150.00",
        category: "DRESSES",
        img: "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?w=500&auto=format&fit=crop",
        badge: "SALE"
    },
    {
        id: 3,
        name: "Casual t-shirt",
        price: "$50.00",
        category: "TOPS",
        img: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500&auto=format&fit=crop",
        badge: ""
    },
    {
        id: 4,
        name: "Summer hat",
        price: "$80.00",
        category: "ACCESSORIES",
        img: "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=500&auto=format&fit=crop",
        badge: "NEW"
    },
    {
        id: 5,
        name: "Leather bag",
        price: "$300.00",
        category: "BAGS",
        img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&auto=format&fit=crop",
        badge: ""
    },
    {
        id: 6,
        name: "Running shoes",
        price: "$120.00",
        category: "SHOES",
        img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop",
        badge: ""
    },
    {
        id: 7,
        name: "Floral blouse",
        price: "$90.00",
        category: "TOPS",
        img: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=500&auto=format&fit=crop",
        badge: "SALE"
    },
    {
        id: 8,
        name: "Denim jacket",
        price: "$180.00",
        category: "JACKETS",
        img: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=500&auto=format&fit=crop",
        badge: ""
    },
    {
        id: 9,
        name: "Scarf",
        price: "$40.00",
        category: "ACCESSORIES",
        img: "https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?w=500&auto=format&fit=crop&q=60",
        badge: ""
    },
    {
        id: 10,
        name: "Backpack",
        price: "$110.00",
        category: "BAGS",
        img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop",
        badge: "NEW"
    },
];

const ProductGrid = () => {
    return (
        <div className="product-list-container">
            <div className="shop-grid">
                {products.map((product) => (
                    <div key={product.id} className="shop-product-card">
                        <div className="shop-product-image-wrap">
                            <img
                                src={product.img}
                                alt={product.name}
                                className="shop-product-image"
                                style={{
                                    width: '100%',
                                    height: '350px',
                                    objectFit: 'cover'
                                }}
                            />

                            <div className="shop-badges">
                                {product.badge && (
                                    <span className={`shop-badge badge-${product.badge.toLowerCase()}`}>
                                        {product.badge}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="shop-product-info">
                            <div className="shop-category">{product.category}</div>
                            <h3 className="shop-title">{product.name}</h3>
                            <div className="shop-price">{product.price}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="shop-pagination">
                <span className="page-link">PREV</span>
                <span className="page-link active">1</span>
                <span className="page-link">2</span>
                <span className="page-link">3</span>
                <span className="page-link">NEXT</span>
            </div>
        </div>
    );
};

export default ProductGrid;
