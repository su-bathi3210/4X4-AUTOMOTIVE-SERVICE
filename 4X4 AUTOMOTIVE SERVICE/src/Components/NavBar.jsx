import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import '../App.css';
import logo from '../Assets/Automotive.png';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <Link to="/" className="logo-link">
                    <img src={logo} alt="Logo" className="logo-img" />
                </Link>
            </div>

            <div className="navbar-right-group">
                <ul className="navbar-links">
                    <li><NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink></li>
                    <li><NavLink to="/About" className={({ isActive }) => isActive ? 'active' : ''}>About Us</NavLink></li>
                    <li><NavLink to="/Gallery" className={({ isActive }) => isActive ? 'active' : ''}>Gallery</NavLink></li>
                    <li><NavLink to="/Services" className={({ isActive }) => isActive ? 'active' : ''}>Services</NavLink></li>
                    <li><NavLink to="/Contact" className={({ isActive }) => isActive ? 'active' : ''}>Contact</NavLink></li>
                </ul>

                <Link to="/booking">
                    <button className="book-now-btn">Get an Estimate &gt;</button>
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;