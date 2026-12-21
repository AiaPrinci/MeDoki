import './style.css';
import HomeHeader from './HomeHeader';
import DarkVeil from './animation/background';
import HowItWorks from './HowItWorks';
import Tools from './toolsSection';
import HelpSection from './HelpSection';
import Slider from './slider';
import CustomText from './techText';

const Home = () => {
    return (
        <>
            <div style={{width: '100%', position: 'absolute', zIndex: '-1', height: '100vh'}}>
                <DarkVeil />
            </div>
            <div className='HomePage'>
                <HomeHeader />
                <Slider />
                <HowItWorks />
                <Tools />
                <HelpSection />
                <CustomText />
            </div>
        </>
    );
};

export default Home;