import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="container navbar-content">
                <div className="navbar-left">
                    <Link to="/" className="logo">Medium</Link>
                </div>
                <div className="navbar-right">
                    <ul className="nav-links">
                        <li><Link to="/">Our story</Link></li>
                        <li><Link to="/">Membership</Link></li>
                        <li><Link to="/write" className="nav-write">Write</Link></li>
                        <li><Link to="/">Sign in</Link></li>
                    </ul>
                    <button className="get-started-btn">Get started</button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
