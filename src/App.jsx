import React, { useState, useMemo } from "react";
import Header from "./components/Layout/Header";
import Footer from "./components/Layout/Footer";
import Sidebar from "./components/Layout/Sidebar";
import PostList from "./components/Post/PostList";
import CreatePost from "./components/Post/CreatePost";
import UserProfile from "./components/User/UserProfile";
import "./App.css";

function App() {
    // Sample initial posts data
    const initialPosts = [
        {
            id: 1,
            title: "Getting Started with React Hooks",
            excerpt: "Learn the fundamentals of React Hooks and how they can simplify your component logic. Hooks are a powerful addition to React that let you use state and other features without writing a class component.",
            author: "Alex Chen",
            date: "April 19, 2026",
            category: "Technology",
            likes: 24,
            liked: false
        },
        {
            id: 2,
            title: "Web Design Trends for 2026",
            excerpt: "Discover the latest web design trends that are shaping the internet. From minimalist interfaces to bold typography, learn what's trending and why. These trends can help you create more engaging and modern websites.",
            author: "Sarah Johnson",
            date: "April 18, 2026",
            category: "Design",
            likes: 18,
            liked: false
        },
        {
            id: 3,
            title: "Building a Successful Online Business",
            excerpt: "Tips and strategies for launching and growing your online business. Learn about marketing, customer retention, and scaling your operations. Success doesn't happen overnight, but with the right strategies, you can build something amazing.",
            author: "Mike Rodriguez",
            date: "April 17, 2026",
            category: "Business",
            likes: 32,
            liked: false
        },
        {
            id: 4,
            title: "The Future of AI in Marketing",
            excerpt: "Explore how artificial intelligence is revolutionizing the marketing landscape. From personalization to predictive analytics, AI is changing how brands connect with customers. Understand the implications and opportunities.",
            author: "Emily Watson",
            date: "April 16, 2026",
            category: "Marketing",
            likes: 27,
            liked: false
        },
        {
            id: 5,
            title: "Digital Wellness and Work-Life Balance",
            excerpt: "In today's connected world, maintaining digital wellness is crucial. Learn strategies to balance your online presence with real-life activities. Your mental health matters, and finding equilibrium is essential for long-term success.",
            author: "Lisa Park",
            date: "April 15, 2026",
            category: "Lifestyle",
            likes: 15,
            liked: false
        }
    ];

    // State for posts
    const [posts, setPosts] = useState(initialPosts);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState(null);

    // Current user profile
    const currentUser = {
        name: "Joy",
        avatar: "😊",
        role: "Community Manager",
        bio: "Passionate about building communities and sharing knowledge. I love connecting with people from different backgrounds and learning new things every day.",
        posts: 12,
        followers: 256,
        following: 89
    };

    // Handle adding a new post
    const handleAddPost = (newPost) => {
        setPosts([newPost, ...posts]);
    };

    // Handle liking/unliking a post
    const handleLikePost = (postId) => {
        setPosts(
            posts.map((post) =>
                post.id === postId
                    ? {
                        ...post,
                        likes: post.liked ? post.likes - 1 : post.likes + 1,
                        liked: !post.liked
                    }
                    : post
            )
        );
    };

    // Handle deleting a post
    const handleDeletePost = (postId) => {
        if (confirm("Are you sure you want to delete this post?")) {
            setPosts(posts.filter((post) => post.id !== postId));
        }
    };

    // Handle search
    const handleSearchChange = (term) => {
        setSearchTerm(term);
    };

    // Handle category filter
    const handleCategoryFilter = (category) => {
        setSelectedCategory(selectedCategory === category ? null : category);
    };

    // Filter and search posts
    const filteredPosts = useMemo(() => {
        return posts.filter((post) => {
            const matchesSearch =
                post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                post.author.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesCategory = !selectedCategory || post.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [posts, searchTerm, selectedCategory]);

    // Handle login click
    const handleLoginClick = () => {
        alert("Login feature coming soon!");
    };

    return (
        <div className="app">
            <Header onLoginClick={handleLoginClick} />

            <div className="app-container">
                <main className="main-content">
                    <section className="hero">
                        <div className="hero-content">
                            <h1>Welcome to CommunityHub</h1>
                            <p>
                                A platform for sharing ideas, connecting with others, and growing together
                            </p>
                        </div>
                    </section>

                    <div className="content-wrapper">
                        <aside className="sidebar-wrapper">
                            <Sidebar
                                onCategoryFilter={handleCategoryFilter}
                                searchTerm={searchTerm}
                                onSearchChange={handleSearchChange}
                            />
                            
                            <UserProfile user={currentUser} />
                        </aside>

                        <div className="posts-wrapper">
                            <CreatePost onAddPost={handleAddPost} />

                            <div className="filter-info">
                                {selectedCategory && (
                                    <div className="active-filter">
                                        Filtering by: <strong>{selectedCategory}</strong>
                                        <button
                                            className="clear-filter"
                                            onClick={() => setSelectedCategory(null)}
                                        >
                                            Clear
                                        </button>
                                    </div>
                                )}
                                {searchTerm && (
                                    <div className="search-info">
                                        Found {filteredPosts.length} post{filteredPosts.length !== 1 ? "s" : ""} matching "{searchTerm}"
                                    </div>
                                )}
                            </div>

                            <PostList
                                posts={filteredPosts}
                                onLike={handleLikePost}
                                onDelete={handleDeletePost}
                            />
                        </div>
                    </div>
                </main>
            </div>

            <Footer />
        </div>
    );
}

export default App;
