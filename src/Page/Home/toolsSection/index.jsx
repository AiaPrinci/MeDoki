import './style.css';
import Magnet from '@/Magnet/Magnet';
import { Link } from 'react-router-dom';

const Tools = () => {

    const cards = [
        {
            title: "Symptom Checker",
            desc: "Enter how you feel to instantly analyze symptoms and explore potential care options.",
            link: "medoki/symptom-checker",
        },
        {
            title: "Medication Guide",
            desc: "Explore over-the-counter remedies, active ingredients, and plain-language dosage instructions.",
            link: "medoki/medication-guide",
        },
        {
            title: "Interaction Guard",
            desc: "Cross-check multiple medications to prevent ingredient overlap and drug interaction risks.",
            link: "medoki/interaction-guard",
        },
        {
            title: "Doctor Escalation",
            desc: "Recognize critical red-flag symptoms with clear guidance on when to consult a physician.",
            link: "medoki/doctor-escalation",
        },
        {
            title: "Health Library",
            desc: "Browse trusted educational guides for cold & flu, allergies, pediatric care, and more.",
            link: "medoki/health-library",
        },
    ];

    return (
        <div className='tools'>
            <div className='tools_title_container'>
                <div className='tools_title_inner_container'>
                    <div>
                        <h2>Get Started <span>in seconds</span>.</h2>
                        <p>Explore symptoms, find verified medication options, and make informed health decisions with MeDoki.</p>
                    </div>
                    <div className='tools_title_btns_container'>
                        <Magnet padding={100} magnetStrength={2}>
                            <Link to='/medoki'>
                                <button className='tools_title_btn' id='ttb1'>Get Started</button>
                            </Link>
                        </Magnet>
                        <Magnet padding={100} magnetStrength={2}>
                            <button className='tools_title_btn glass' id='ttb2'>Browse Guides</button>
                        </Magnet>
                    </div>
                </div>
            </div>
            <ul className='tools_cards_container'>
                {cards.map((card) => (
                    <li className='tools_cards'>
                        <div className='tools_cards_line'></div>
                        <a className='tools_cards_inner' href="">
                            <div>
                                <h3>{card.title}</h3>
                                <p>{card.desc}</p>
                            </div>
                            <p>{card.link}</p>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Tools;