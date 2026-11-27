import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from '../../context/AuthContext.jsx';
import './Navbar.css'

const mainPages = [
    { label: 'Home', path: '/' },
    { label: 'Booking', path: '/booking' },
    { label: 'Contact', path: '/contact' },
]

const shopPages = [
    { label: 'Hair Products', path: '/hairshop' },
    { label: 'Clothes & Accessories', path: '/shop' },
]

function Navbar() {
    const navigate = useNavigate()
    const { user, logout } = useAuth()
    const [menuOpen, setMenuOpen] = useState(false)

    const goTo = (path) => {
        setMenuOpen(false)
        navigate(path)
    }

    const handleLogout = () => {
        setMenuOpen(false)
        logout()
    }

    return (
        <nav className="navbar">
            {/* <span className="navbar-brand">Fresh Chapter Barbers</span> */}
            <Link to="/" className="navbar-brand">Fresh Chapter Barber</Link>

            <div className="navbar-right">
                {user && <span className="navbar-username">Hi, {user.name}</span>}

                <button
                    onClick={() => setMenuOpen((open) => !open)}
                    className="navbar-menu-btn"
                    aria-label="Toggle menu"
                >
                    <span className={`navbar-menu-line ${menuOpen ? 'navbar-menu-line-top' : ''}`}></span>
                    <span className={`navbar-menu-line ${menuOpen ? 'navbar-menu-line-bottom' : ''}`}></span>

                </button>
            </div>

            {menuOpen && (
                <div className="navbar-overlay" onClick={() => setMenuOpen(false)}>
                    <div className="navbar-panel" onClick={(e) => e.stopPropagation()}>
                        <div className="navbar-panel-links">
                            <div className="navbar-panel-col navbar-panel-col-left">
                                {mainPages.map((page) => (
                                    <button
                                        key={page.label}
                                        onClick={() => goTo(page.path)}
                                        className="navbar-panel-link"
                                    >{page.label}</button>
                                ))}
                            </div>

                            <div className="navbar-panel-col">
                                {shopPages.map((page) => (
                                    <button
                                        key={page.label}
                                        onClick={() => goTo(page.path)}
                                        className="navbar-panel-link"
                                    >{page.label}</button>
                                ))}
                            </div>
                        </div>

                        <div className="navbar-panel-auth">
                            {user ? (
                                <>
                                    <button onClick={() => goTo('/profile')} className="navbar-panel-link">View Profile</button>
                                    <button onClick={handleLogout} className="navbar-panel-link">Logout</button>
                                </>
                            ) : (
                                <button onClick={() => goTo('/login')} className="navbar-panel-link">Login</button>
                            )}
                        </div>
                    </div>
                </div>
            )
            }
        </nav >
    )
}

export default Navbar