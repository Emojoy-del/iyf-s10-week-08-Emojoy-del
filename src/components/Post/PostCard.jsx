import React from "react";
import Card from "../shared/Card";

function PostCard({ post, onLike, onDelete }) {
    return (
        <Card className="post-card">
            <div className="post-header">
                <h3>{post.title}</h3>
                <button className="delete-btn" onClick={() => onDelete(post.id)}>
                    ✕
                </button>
            </div>
            <p className="post-excerpt">{post.excerpt}</p>
            <div className="post-meta">
                <span className="author">👤 {post.author}</span>
                <span className="date">📅 {post.date}</span>
                <span className="category">🏷️ {post.category}</span>
            </div>
            <div className="post-footer">
                <button
                    className={`like-btn ${post.liked ? "liked" : ""}`}
                    onClick={() => onLike(post.id)}
                >
                    ❤️ {post.likes} {post.likes === 1 ? "Like" : "Likes"}
                </button>
            </div>
        </Card>
    );
}

export default PostCard;