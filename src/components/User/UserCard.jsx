import React from "react";
import Card from "../shared/Card";

function UserCard({ user }) {
    return (
        <Card className="user-card">
            <div className="user-avatar">{user.avatar}</div>
            <h3>{user.name}</h3>
            <p className="user-role">{user.role}</p>
            <p className="user-bio">{user.bio}</p>
            <div className="user-stats">
                <div className="stat">
                    <span className="stat-number">{user.posts}</span>
                    <span className="stat-label">Posts</span>
                </div>
                <div className="stat">
                    <span className="stat-number">{user.followers}</span>
                    <span className="stat-label">Followers</span>
                </div>
            </div>
        </Card>
    );
}

export default UserCard;