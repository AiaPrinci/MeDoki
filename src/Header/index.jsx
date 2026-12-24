import './style.css';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase-config';

const Header = () => {
    const [scroll, setScroll] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(
        () => localStorage.getItem('isLoggedIn') === 'true'
    );
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        let lastScrollY = window.scrollY;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY > lastScrollY) {
                setScroll(true);
            } else if (currentScrollY === 0) {
                setScroll(false);
            }

            lastScrollY = currentScrollY;
        }

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => onAuthStateChanged(auth, (user) => {
        setIsLoggedIn(!!user);
        localStorage.setItem('isLoggedIn', String(!!user));
    }), []);
    
    const list = [
        {
            text: "Home",
            link: "/"
        },
        {
            text: "How It Works",
            link: "/"
        },
        {
            text: "AboutUs",
            link: "/about"
        }
    ];

    return (
        <header>
            <div className='header glass' style={{width: `${scroll ? "1000px" : "1260px"}`, borderRadius: `${scroll ? "50px" : "15px"}`}}>
                <Link to="/">
                    <h1 className='header_title'>Me<span>Doki</span></h1>
                </Link>
                <nav>
                    <ul className='header_list'>
                        {list.map((item) => (
                            <Link to={item.link}>
                                <li>{item.text}</li>
                            </Link>
                        ))}
                    </ul>
                </nav>
                <div className='header_registration_container'>
                    {isLoggedIn ? (
                        <>
                            <Link to="/profile">
                                <div className='logIn_btn'>
                                    <p>Profile</p>
                                </div>
                            </Link>
                            <Link to="/medoki">
                                <div className='signUp_btn'>
                                    <p>Go to app</p>
                                </div>
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link to="/login">
                                <div className='logIn_btn'>
                                    <p>Log In</p>
                                </div>
                            </Link>
                            <Link to="/medoki">
                                <div className='signUp_btn'>
                                    <p>Get Started</p>
                                </div>
                            </Link>
                        </>
                    )}
                    <div className='burger_menu' onClick={() => setMenuOpen((prev) => !prev)}>
                        <div className={`burger_menu_line ${menuOpen ? 'open' : ''}`}></div>
                        <div className={`burger_menu_mid_line ${menuOpen ? 'open' : ''}`}></div>
                        <div className={`burger_menu_line ${menuOpen ? 'open' : ''}`}></div>
                    </div>
                </div>
            </div>
            <ul className={`burger_menu_dropdown glass ${menuOpen ? '' : 'open'}`}>
                {list.map((item) => (
                    <Link to={item.link}>
                        <li>{item.text}</li>
                    </Link>
                ))}
            </ul>
        </header>
    );
};

export default Header;