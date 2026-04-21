import React from "react";
import PostCard from "./PostCard";

function PostList({ posts, onLike, onDelete }) {
    if (posts.length === 0) {
        return (
            <div className="no-posts">
                <p>No posts found. Create one to get started!</p>
            </div>
        );
    }

    return (
        <section className="post-list">
            {posts.map((post) => (
                <PostCard
                    key={post.id}
                    post={post}
                    onLike={onLike}
                    onDelete={onDelete}
                />
            ))}
        </section>
    );
}

export default PostList;