import './style.css';
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import emailSvg from '@/assets/svgs/email.svg';
import passwordSvg from '@/assets/svgs/password.svg';
import RotatingText from './rotatingtext/RotatingText';
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from '../firebase-config';

const SignUp = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    async function handleRegister(e) {
        e.preventDefault();
        try {
            const { user } = await createUserWithEmailAndPassword(auth, email, password);
            setMessage(`User registered: ${user.email}`);
            navigate('/medoki')
        } catch (error) {
            setMessage(error.message);
        }
    }

    return (
        <div className='LogIn'>
            <h1>
                Simple
                <RotatingText
                    texts={['Guidance', 'Search', 'Remedies', 'Access']}
                    effect="slide"
                    direction="up"
                    highlight
                    highlightColor="#0070C0"
                    staggerFrom="last"
                    staggerDuration={0.025}
                    splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                    rotationInterval={2000}
                    splitBy="characters"
                    blur={0}
                    auto
                    loop
                    pauseOnHover={false}
                />
                !
            </h1>
            <div className='LogIn_inner'>
                <form onSubmit={handleRegister} className='registration_form glass'>
                    <Link to='/'>
                        <div className='home_page_btn glass'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0070C0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M3 11l9-8 9 8"/>
                                <path d="M5 9.5V21h14V9.5"/>
                                <path d="M9 21v-7h6v7"/>
                            </svg>
                        </div>
                    </Link>
                    <h3>Your correct <span>decision</span></h3>
                    <div className='registration_input glass'>
                        <img src={emailSvg} alt="" />
                        <div className='floating'>
                            <input value={email}  type="email" placeholder='' className='registration_input_inner' id='email' onChange={(e) => setEmail(e.target.value)}/>
                            <label htmlFor="email">Email</label>
                        </div>
                    </div>
                    <div className='registration_input glass'>
                        <img src={passwordSvg} alt="" />
                        <div className='floating'>
                            <input value={password}  type="password" placeholder='' className='registration_input_inner' id='password'onChange={(e) => setPassword(e.target.value)}/>
                            <label htmlFor="password">Password</label>
                        </div>
                    </div>
                    <p style={{fontFamily: 'var(--font)'}}>{message}</p>
                    <button type='submit' className='registration_btn'>Register</button>
                    <p className='form_footer_text'>Already have an account? <Link to='/login'>Log In</Link></p>
                    <Link className='home_page_responsive_btn_parent' to="/">
                        <div className='home_page_responsive_btn glass'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0070C0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M3 11l9-8 9 8"/>
                                <path d="M5 9.5V21h14V9.5"/>
                                <path d="M9 21v-7h6v7"/>
                            </svg>
                        </div>
                    </Link>
                </form>
            </div>
        </div>
    );
};

export default SignUp;