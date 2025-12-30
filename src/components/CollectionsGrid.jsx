import React from 'react';
import './CollectionsGrid.css';

const CollectionsGrid = () => {
    const collections = [
        {
            id: 1,
            name: "Sorts Shoe",
            title: "Winter collections",
            discount: "Flat 50% Off",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop",
            bg: "#eef9f1" // Mint
        },
        {
            id: 2,
            name: "Women's",
            title: "Winter collections",
            discount: "Flat 50% Off",
            image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=1000&auto=format&fit=crop",
            bg: "#fef4e8" // Beige
        },
        {
            id: 3,
            name: "Men's",
            title: "Winter collections",
            discount: "Flat 50% Off",
            image: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=1000&auto=format&fit=crop",
            bg: "#fef5fa" // Pink
        }
    ];

    return (
        <section className="collections-section section-padding" id="collection">
            <div className="container">
                <div className="collections-grid">
                    {collections.map((item) => (
                        <div key={item.id} className="collection-item">
                            <div className="collection-img">
                                <img src={item.image} alt={item.name} />
                            </div>
                            <div
                                className="collection-card"
                                style={{ backgroundColor: item.bg }}
                            >
                                <span className="col-name">{item.name}</span>
                                <h3 className="col-title">{item.title}</h3>
                                <span className="col-discount">{item.discount}</span>
                                <a href="#" className="col-btn">VIEW COLLECTION</a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CollectionsGrid;
