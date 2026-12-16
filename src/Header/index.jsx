import './style.css';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Header = () => {
    const [scroll, setScroll] = useState(false);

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
                    <div className='logIn_btn'>
                        <p>Log In</p>
                    </div>
                    <div className='signUp_btn'>
                        <p>Get Started</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;