import React from 'react';
import './BlogSection.css';

const BlogSection = () => {
    const blogs = [
        {
            id: 1,
            title: "Advertising Outdoors",
            date: "Jan 25, 2025",
            image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop"
        },
        {
            id: 2,
            title: "Fashion Trends 2025",
            date: "Jan 12, 2025",
            image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1000&auto=format&fit=crop"
        }
    ];

    return (
        <section className="blog-section section-padding" id="blog">
            <div className="container">
                <div className="text-center">
                    <span className="section-subtitle">LATEST NEWS</span>
                    <h2 className="section-title">Our Blog</h2>
                </div>

                <div className="blog-grid">
                    {blogs.map(blog => (
                        <div key={blog.id} className="blog-card">
                            <div className="blog-img">
                                <img src={blog.image} alt={blog.title} />
                                <div className="blog-overlay"></div>
                            </div>
                            <div className="blog-content">
                                <span className="blog-date">{blog.date}</span>
                                <h3>{blog.title}</h3>
                                <a href="#" className="read-more">READ MORE</a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BlogSection;
