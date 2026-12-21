import './style.css';
import HomeHeader from './HomeHeader';
import DarkVeil from './animation/background';
import HowItWorks from './HowItWorks';
import Tools from './tools';

const Home = () => {
    return (
        <>
            <div style={{width: '100%', position: 'absolute', zIndex: '-1', height: '100vh'}}>
                <DarkVeil />
            </div>
            <div className='HomePage'>
                <HomeHeader />
                <HowItWorks />
                <Tools />
            </div>
        </>
    );
};

export default Home;