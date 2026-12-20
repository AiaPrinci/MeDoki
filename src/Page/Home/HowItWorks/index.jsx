import './style.css';

const HowItWorks = () => {

    const cards = [
        {
            num: '01',
            header: 'Multi-symptom search',
            title: 'Enter Your Symptoms',
            text: 'Type what you are feeling—like headache, sore throat, or seasonal allergies—and select age group or preferred dosage form.',
        },
        {
            num: '02',
            header: 'Interaction guard',
            title: 'Check Ingredients & Safety',
            text: 'Compare active ingredients side-by-side and spot overlapping compounds, drowsiness alerts, or potential interactions automatically.',
        },
        {
            num: '03',
            header: 'Doctor-escalation cues',
            title: 'Compare & Consult',
            text: 'Get plain-language dosage guidance, OTC alternatives, and clear signs on when symptoms require seeing a physician.',
        }
    ];

    return (
        <div className='HowItWorks'>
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
                Simple & Safe Process
            </div>
            <h2 className='HowItWorks_title'>From symptoms to safe options <span>in seconds</span>.</h2>
            <p className='HowItWroks_text'>Built to take the guesswork out of over-the-counter relief with clear ingredient breakdowns and safety checks.</p>
            <div className='HowItWorks_cards_container'>
                {cards.map((card) => (
                    <div className='HowItWorks_cards'>
                        <div className='HowItWorks_cards_header_container'>
                            <p className='HowItWorks_cards_num'>{card.num}</p>
                            <p className='HowItWorks_cards_header'>{card.header}</p>
                        </div>
                        <div className='HowItWorks_cards_title_container'>
                            <h3 className='HowItWorks_cards_title'>{card.title}</h3>
                            <p className='HowItWorks_cards_text'>{card.text}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HowItWorks;