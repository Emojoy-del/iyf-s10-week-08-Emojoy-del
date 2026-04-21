import React, { useState } from "react";
import Button from "../shared/Button";
import Input from "../shared/Input";
import Card from "../shared/Card";

function CreatePost({ onAddPost }) {
    const [title, setTitle] = useState("");
    const [excerpt, setExcerpt] = useState("");
    const [category, setCategory] = useState("Technology");
    const [showForm, setShowForm] = useState(false);

    const categories = ["Technology", "Design", "Marketing", "Business", "Lifestyle"];

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim() || !excerpt.trim()) {
            alert("Please fill in all fields");
            return;
        }

        const newPost = {
            id: Date.now(),
            title,
            excerpt,
            author: "You",
            date: new Date().toLocaleDateString(),
            category,
            likes: 0,
            liked: false
        };

        onAddPost(newPost);
        setTitle("");
        setExcerpt("");
        setCategory("Technology");
        setShowForm(false);
    };

    return (
        <Card className="create-post">
            {!showForm ? (
                <Button
                    label="✍️ Create New Post"
                    onClick={() => setShowForm(true)}
                    className="create-btn"
                />
            ) : (
                <form onSubmit={handleSubmit}>
                    <h3>Create a New Post</h3>
                    
                    <div className="form-group">
                        <label>Title:</label>
                        <Input
                            type="text"
                            placeholder="Enter post title..."
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Content:</label>
                        <Input
                            type="textarea"
                            placeholder="Write your post content..."
                            value={excerpt}
                            onChange={(e) => setExcerpt(e.target.value)}
                            rows={5}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Category:</label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="input"
                        >
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>
                                    {cat}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-actions">
                        <Button label="Post" type="submit" className="submit-btn" />
                        <Button
                            label="Cancel"
                            onClick={() => setShowForm(false)}
                            className="cancel-btn"
                        />
                    </div>
                </form>
            )}
        </Card>
    );
}

export default CreatePost;