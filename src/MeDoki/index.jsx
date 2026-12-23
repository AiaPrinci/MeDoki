import './style.css';
import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';

const emptyAnswers = {
    symptomIds: [],
    timeId: '01',
    pain: 3,
    warningIds: [],
    highRisk: false,
    cart: {},
};

const MeDoki = () => {
    const [answers, setAnswers] = useState(emptyAnswers);

    const update = (changes) => setAnswers((prev) => ({ ...prev, ...changes }));
    const reset = () => setAnswers(emptyAnswers);

    const location = useLocation();

    const tabs = [
        {
            name: "Symptoms",
            link: 'symptoms'
        },
        {
            name: "Details",
            link: 'details',
        }, 
        {
            name: "Warning signs",
            link: "warningsigns"
        },
        {
            name: "Results",
            link: "results"
        }
    ];

    return (
        <div className='MeDoki'>
            <div className='MeDoki_inner'>
                <div className='MeDoki_iner_title_container'>
                    <h2 className='MeDoki_inner_title'>Your first step <span>when you feel sick</span>.</h2>
                    <p>Choose your symptoms and get simple guidance. Available 24/7.</p>
                </div>
                <div className='MeDoki_app_container glass'>
                    <ul className='MeDoki_app_tabs_container'>
                        {tabs.map((tab) => (
                            <NavLink key={tab.link} style={{width: "100%"}} to={tab.link}>
                                <li style={{backgroundColor: location.pathname === `/medoki/${tab.link}` ? "var(--blue)" : "transparent" }} className='MeDoki_app_tab'>
                                    <p style={{color: location.pathname === `/medoki/${tab.link}` ? "var(--white)" : "var(--blue)"}}>{tab.name}</p>
                                </li>
                            </NavLink>
                        ))}
                    </ul>
                    <Outlet context={{ answers, update, reset }} />
                    <p>MeDoki does not diagnose. If you feel worse, contact a doctor. In an emergency call 112.</p>
                </div>
            </div>
        </div>
    );
};

export default MeDoki;