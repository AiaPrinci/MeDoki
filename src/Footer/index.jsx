import './style.css';
import facebook from '@/assets/svgs/facebook.svg';
import instagram from '@/assets/svgs/instagram.svg';
import { Link } from 'react-router-dom';

const Footer = () => {

    const socials = [
        {
            src: facebook,
            link: "",
        },
        {
            src: instagram,
            link: ""
        }
    ];

    return (
        <footer>
            <div className='footer_inner glass'>
                <div className='footer_title_side_container'>
                    <div>
                        <h2>Me<span>Doki</span></h2>
                        <p>Your health, made simpler</p>
                    </div>
                    <div className='socials_footer_icons_container'>
                        {socials.map((social) => (
                            <Link to={social.link} target='_blank'>
                                <div className='social_footer_icon'>
                                    <img src={social.src} width="32" alt="" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
            <p style={{width: "100%", maxWidth: "1260px", margin: "0 auto", fontFamily: "var(--font)"}}>This website is created by: <Link to="https://davitjimsheleishvili.netlify.app/" target='_blank'  className='footer_name'>Davit Jimsheleishvili</Link></p>
        </footer>
    );
};

export default Footer;