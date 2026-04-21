import React from "react";

function Header({ onLoginClick }) {
    return (
        <header className="header">
            <div className="header-container">
                <div className="logo">
                    <h1>🏘️ CommunityHub</h1>
                </div>
                <nav className="nav">
                    <a href="#home">Home</a>
                    <a href="#posts">Posts</a>
                    <a href="#about">About</a>
                    <a href="#contact">Contact</a>
                </nav>
                <div className="user-menu">
                    <button className="login-btn" onClick={onLoginClick}>
                        Login
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Header;