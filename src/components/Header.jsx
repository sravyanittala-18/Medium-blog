import React from 'react';
import { Link } from 'react-router-dom';
import { useBlogs } from '../context/BlogContext';
import './Header.css';

const Header = () => {
    const { user } = useBlogs();

    return (
        <header className="main-header">
            <div className="search-bar">
                <input type="text" placeholder="Search blogs..." />
            </div>
            <div className="header-actions">
                <Link to="/write" className="write-icon-link" title="Write a story">
                    <span className="icon">📝</span>
                    <span className="text">Write</span>
                </Link>
                <div className="user-profile-header">
                    <Link to="/profile">
                        <img src={user.avatar} alt={user.name} className="header-avatar" />
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Header;
