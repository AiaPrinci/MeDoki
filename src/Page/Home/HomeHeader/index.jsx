import './style.css';
import DitherVeil from './DitherVeil/DitherVeil';
import medic from '@/assets/images/medic.png';

const HomeHeader = () => {
    return (
        <div className='home'>
            <div className='inner_home'>
                <div className='inner_home_text_container'>
                    <div className='title_btn glass'>Best option when you feel sick</div>
                    <h1 className='home_title'>Your health, <span>made simpler</span>.</h1>
                    <p>Not sure what to take when you're feeling unwell? MeDoki helps you explore medication options based on your symptoms and make more informed health decisions.</p>
                    <div className='inner_home_text_buttons_container'>
                        <div className='inner_home_btn'>Get Started</div>
                    </div>
                </div>
                <div style={{filter: 'drop-shadow(5px 5px 10px #0000008c)', height: '600px', position: 'relative' }}>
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