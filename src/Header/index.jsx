import './style.css';
import { Link } from 'react-router-dom';

const Header = () => {
    
    const list = [
        {
            text: "Home",
            link: "/"
        },
        {
            text: "AboutUs",
            link: "/about"
        }
    ];

    return (
        <header>
            <div className='header glass'>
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
            </div>
        </header>
    );
};

export default Header;