import './style.css';
import { useEffect, useState } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { auth, db } from '../firebase-config';
import WarpText from './WarpText/WarpText';
import userIcon from '@/assets/images/user.png'

const Profile = () => {
    const user = auth.currentUser;
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        getDoc(doc(db, 'users', user.uid))
            .then((snap) => setName(snap.data()?.name ?? ''))
            .catch((error) => setMessage(error.message));
    }, [user.uid]);

    async function handleSave(e) {
        e.preventDefault();
        try {
            await setDoc(doc(db, 'users', user.uid), { name }, { merge: true });
            setMessage('Saved!');
            setTimeout(() => {
                setMessage('');
            }, 2000);
        } catch (error) {
            setMessage(error.message);
        }
    };

    return (
        <div className='profile'>
            <div className='profile_title'>
                <WarpText 
                    text={`Hello ${name}.`}
                    warpStrength={0.08}
                    warpScale={1.7}
                    speed={0.55}
                    lens="bulge"
                    pointerInfluence={0.42}
                    pointerStrength={0.38}
                    refraction={0.018}
                    chromatic={0.35}
                    idleDrift={0.2}
                    ripple
                    clickRipple
                    intro
                    fontSize={116}
                    fontWeight={800}
                    style={{ height: '200px', color: 'var(--blue)' }}
                    fontFamily="var(--titleBold)"
                    letterSpacing="-0.06em"
                    lineHeight={0.9}
                />
                <p>Manage your account details and security.</p>
            </div>
            <div className='profile_inner'>
                <div className='user_aside glass'>
                    <img src={userIcon} className='user_icon' alt="" />
                    <p className='user_aside_user_name'>{name}</p>
                    <p className='user_aside_user_email'>{user.email}</p>
                    <button className='logout_btn' type="button" onClick={() => signOut(auth)}>Log out</button>
                </div>
                <div className='user_info'>
                    <form onSubmit={handleSave} className='username_change_form glass'>
                        <h3>Change you <span>username</span>.</h3>
                        <div className='username_change_container glass'>
                            <input maxLength='25'  className='username_input'  id='username' value={name} onChange={(e) => setName(e.target.value)} placeholder="" />
                            <label htmlFor="username">Your Name</label>
                        </div>
                        <button className='username_save_btn' type="submit">Save</button>
                        <p>{message}</p>
                    </form>
                    <div className='user_credential_change_container glass'>
                        <div>
                            <h3>Email address</h3>
                            <p>{user.email}</p>
                        </div>
                        <button className='change_credential_btn'>Change Email</button>
                    </div>
                    <div className='user_credential_change_container glass'>
                        <div>
                            <h3>Password</h3>
                            <p>••••••••••</p>
                        </div>
                        <button className='change_credential_btn'>Change Password</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;