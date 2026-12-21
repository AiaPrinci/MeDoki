import './style.css';
import Magnet from '@/Magnet/Magndet';

const HelpSection = () => {
    return (
        <div className='HelpSection'>
            <div className='HelpSection_line'></div>
            <div className='HelpSection_inner'>
                <h2>Need a <span>support</span>?</h2>
                <div className='HelpSeleciton_btns_container'>
                    <Magnet padding={100} magnetStrength={2}>
                        <button className='HelpSelection_btn' id='hsb1'>How It Works</button>
                    </Magnet>
                    <Magnet padding={100} magnetStrength={2}>
                        <button className='HelpSelection_btn glass' id='hsb2'>Contact Us</button>
                    </Magnet>
                </div>
            </div>
            <div className='HelpSection_line'></div>
        </div>
    );
};

export default HelpSection;