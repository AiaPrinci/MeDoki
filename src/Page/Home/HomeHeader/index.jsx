import './style.css';
import DitherVeil from './DitherVeil/DitherVeil';
import medic from '@/assets/images/medic.png';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const HomeHeader = () => {
    return (
        <div className='home'>
            <div className='inner_home'>
                <div className='inner_home_text_container'>
                    <div className='title_btn glass'>
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                        >
                            <path
                                d="M11 3L12.6 8.4L18 10L12.6 11.6L11 17L9.4 11.6L4 10L9.4 8.4L11 3Z"
                                fill="#0070C0"
                            />
                            <path
                                d="M18.5 14L19.3 16.7L22 17.5L19.3 18.3L18.5 21L17.7 18.3L15 17.5L17.7 16.7L18.5 14Z"
                                fill="#0070C0"
                                fillOpacity="0.65"
                            />
                        </svg>
                        Best option when you feel sick
                    </div>
                    <h1 className='home_title'>Your health, <span>made simpler</span>.</h1>
                    <p>Not sure what to take when you're feeling unwell? MeDoki helps you explore medication options based on your symptoms and make more informed health decisions.</p>
                    <div className='inner_home_text_input_container glass'>
                        <svg
                            className='search_icon'
                            width='18'
                            height='18'
                            viewBox='0 0 24 24'
                            fill='none'
                            stroke='currentColor'
                            strokeWidth='2.2'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                        >
                            <circle cx='11' cy='11' r='8' />
                            <line x1='21' y1='21' x2='16.65' y2='16.65' />
                        </svg>
                        <input
                            type='text'
                            className='inner_home_input'
                            placeholder='Search symptoms, e.g. cough, headache, mild fever...'
                        />
                        <Link to='/medoki'>
                            <div className='inner_home_input_btn'>
                                Explore Options
                            </div>
                        </Link>
                    </div>
                </div>
                <div className='home_header_ditherveil' style={{filter: 'drop-shadow(5px 5px 10px #0000008c)', height: '600px', position: 'relative' }}>
                    <DitherVeil
                        src={medic}
                        pattern="floyd"
                        pixelSize={0}
                        inkColor="#92929254"
                        paperColor="#f4f1ea"
                        revealRadius={200}
                        softness={0.6}
                        linger={1}
                        fit="contain"
                        rimColor="#a78bfa"
                        palette="duotone"
                        levels={2}
                        contrast={1.15}
                        brightness={0}
                        rim={0}
                        reverse={false}
                        wander={false}
                        clickBurst
                    />
                </div>
            </div>
        </div>
    );
};

export default HomeHeader;