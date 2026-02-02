import React, {useState} from 'react';
import { Link } from 'react-router-dom';
import '../styles/global.css';

function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="navbar">
            <div className="nav-container">
                <Link to="/" className="nav-logo">Shop<span>Easy</span></Link>

                <button
                    className="nav-toggle"
                    aria-label="Toggle menu"
                    onClick={() => setOpen(!open)}
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </button>

                <nav className={`nav-links ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
                    <Link to="/">Home</Link>
                    <Link to="/products">Products</Link>
                    <Link to="/cart" className="cart-link">Cart <span className="cart-badge">0</span></Link>
                    <Link to="/about">About</Link>
                    <Link to="/login">Login</Link>
                </nav>
            </div>
        </header>
    );
}

export default Navbar;