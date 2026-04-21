import React from "react";

function Sidebar({ onCategoryFilter, searchTerm, onSearchChange }) {
    const categories = ["Technology", "Design", "Marketing", "Business", "Lifestyle"];
    
    const popularPosts = [
        "Getting Started with React",
        "Web Design Trends 2026",
        "Business Growth Tips",
        "AI in Marketing",
        "Community Building Guide"
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-section">
                <h3>About</h3>
                <p>
                    CommunityHub is a platform for sharing ideas, connecting with others, and growing together as a community.
                </p>
            </div>

            <div className="sidebar-section">
                <h3>Search</h3>
                <input
                    type="text"
                    placeholder="Search posts..."
                    className="search-input"
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                />
            </div>

            <div className="sidebar-section">
                <h3>Categories</h3>
                <ul className="categories-list">
                    {categories.map((category) => (
                        <li key={category}>
                            <button 
                                className="category-btn"
                                onClick={() => onCategoryFilter(category)}
                            >
                                {category}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="sidebar-section">
                <h3>Popular Posts</h3>
                <ul className="popular-posts">
                    {popularPosts.map((post, index) => (
                        <li key={index}>{post}</li>
                    ))}
                </ul>
            </div>
        </aside>
    );
}

export default Sidebar;