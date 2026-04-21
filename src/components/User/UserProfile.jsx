import React from "react";
import Card from "../shared/Card";

function UserProfile({ user }) {
    return (
        <Card className="user-profile">
            <div className="profile-header">
                <div className="profile-avatar">{user.avatar}</div>
                <div className="profile-info">
                    <h2>{user.name}</h2>
                    <p className="profile-role">{user.role}</p>
                </div>
            </div>
            
            <div className="profile-bio">
                <h3>About</h3>
                <p>{user.bio}</p>
            </div>

            <div className="profile-stats">
                <div className="profile-stat">
                    <span className="stat-label">Posts</span>
                    <span className="stat-number">{user.posts}</span>
                </div>
                <div className="profile-stat">
                    <span className="stat-label">Followers</span>
                    <span className="stat-number">{user.followers}</span>
                </div>
                <div className="profile-stat">
                    <span className="stat-label">Following</span>
                    <span className="stat-number">{user.following}</span>
                </div>
            </div>

            <div className="profile-actions">
                <button className="btn follow-btn">Follow</button>
                <button className="btn message-btn">Message</button>
            </div>
        </Card>
    );
}

export default UserProfile;