import React from 'react';
import { NavLink } from 'react-router-dom';
import { useBlogs } from '../context/BlogContext';
import './Sidebar.css';

const Sidebar = () => {
    const { library } = useBlogs();

    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <h1>MEDIUM</h1>
            </div>
            <nav className="sidebar-nav">
                <NavLink to="/" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                    <span className="icon">🏠</span> Home
                </NavLink>
                <NavLink to="/library" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                    <span className="icon">🔖</span> Library ({library.length})
                </NavLink>
                <NavLink to="/stories" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                    <span className="icon">📖</span> Stories
                </NavLink>
                <NavLink to="/profile" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                    <span className="icon">👤</span> Profile
                </NavLink>
                <NavLink to="/stats" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                    <span className="icon">📊</span> Stats
                </NavLink>
            </nav>
        </aside>
    );
};

export default Sidebar;
