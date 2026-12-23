import './style.css';
import symptoms from './symptoms.json';
import { useState } from 'react';
import { Navigate, useNavigate, useOutletContext } from 'react-router-dom';

// 0 = Self-care, 1 = Pharmacy, 2 = Doctor, 3 = Emergency
const levels = [
    { name: 'Self-care', text: 'Rest, drink fluids and watch your symptoms.' },
    { name: 'Pharmacy', text: 'Ask a pharmacist about over-the-counter options.' },
    { name: 'Doctor', text: 'Book a visit with a doctor.' },
    { name: 'Emergency', text: 'Call 112 now.' },
];

// keys are the ids from symptoms.json
const causes = {
    '01': 'An infection, such as a cold or flu',
    '02': 'Common cold or another viral infection',
    '03': 'Tension, tiredness or dehydration',
    '04': 'A viral infection such as a cold',
    '05': 'Indigestion or a stomach infection',
    '06': 'A stomach bug or something you ate',
};

const medicines = {
    '01': { name: 'Paracetamol', text: 'for fever' },
    '02': { name: 'Cough syrup', text: 'a pharmacist can match it to a dry or chesty cough' },
    '03': { name: 'Paracetamol', text: 'for headache' },
    '04': { name: 'Throat lozenges', text: 'to soothe a sore throat' },
    '05': { name: 'Antacid', text: 'only for heartburn or indigestion' },
    '06': { name: 'Oral rehydration salts', text: 'to replace lost fluids' },
};

const getLevel = ({ symptomIds, timeId, pain, warningIds }) => {
    if (warningIds.length > 0) return 3;
    if (timeId === '03' || pain >= 7) return 2;

    const onlyHeadache = symptomIds.length === 1 && symptomIds[0] === '03';
    if (pain >= 4 || !onlyHeadache) return 1;

    return 0;
};

const Results = () => {
    const { answers, update, reset } = useOutletContext();
    const [showCauses, setShowCauses] = useState(false);
    const [reserved, setReserved] = useState(false);
    const navigate = useNavigate();

    const { symptomIds, warningIds, highRisk, cart } = answers;

    // nothing chosen yet (a warning sign alone must still show Emergency)
    if (symptomIds.length === 0 && warningIds.length === 0) {
        return <Navigate to='/medoki/symptoms' replace />;
    }

    const level = getLevel(answers);
    const selectedSymptoms = symptoms.filter((symptom) => symptomIds.includes(symptom.id));

    // one card per medicine, even if two symptoms share it
    const products = selectedSymptoms
        .map((symptom) => medicines[symptom.id])
        .filter((item, index, all) => all.findIndex((x) => x.name === item.name) === index);

    const cartCount = products.reduce((sum, item) => sum + (cart[item.name] || 0), 0);

    const changeQty = (name, amount) => {
        setReserved(false);
        update({ cart: { ...cart, [name]: Math.max(0, (cart[name] || 0) + amount) } });
    };

    const startAgain = () => {
        reset();
        navigate('/medoki/symptoms');
    };

    return (
        <div className='results'>
            <h3>Your recommended <span>next step</span></h3>

            <div className={`result_card ${level === 3 ? 'urgent' : ''}`}>
                <strong>{levels[level].name}</strong>
                <p>{levels[level].text}</p>
            </div>

            <div className='result_scale'>
                {levels.map((item, index) => (
                    <div
                        key={item.name}
                        className={index === level ? (level === 3 ? 'active urgent' : 'active') : ''}
                    >
                        {item.name}
                    </div>
                ))}
            </div>

            {level < 3 && (highRisk || level === 2) && (
                <div className='notice'>Ask a pharmacist or doctor before taking any medicine.</div>
            )}

            {level < 3 && (
                <>
                    <button
                        className='causes_btn glass'
                        onClick={() => setShowCauses(!showCauses)}
                        aria-expanded={showCauses}
                    >
                        Possible causes {showCauses ? '▲' : '▼'}
                    </button>
                    {showCauses && selectedSymptoms.map((symptom) => (
                        <p key={symptom.id}>{symptom.name}: {causes[symptom.id]}</p>
                    ))}
                </>
            )}

            {level < 2 && (
                <div className='medicines'>
                    <div className='medicines_header'>
                        <h3>Over-the-counter options</h3>
                        <strong>Cart: {cartCount}</strong>
                    </div>

                    <div className='medicines_grid'>
                        {products.map((item) => (
                            <div key={item.name} className='medicine_card glass'>
                                <strong>{item.name}</strong>
                                <p>{item.text}</p>
                                <strong>₾ —</strong>
                                {!highRisk && (
                                    <div className='medicine_actions'>
                                        <button className='MeDoki_continue_btn' onClick={() => changeQty(item.name, 1)}>
                                            Add to cart
                                        </button>
                                        {cart[item.name] > 0 && (
                                            <>
                                                <button
                                                    className='remove_btn'
                                                    onClick={() => changeQty(item.name, -1)}
                                                    aria-label='Remove one'
                                                >
                                                    −
                                                </button>
                                                <strong>{cart[item.name]}</strong>
                                            </>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {!highRisk && cartCount > 0 && (
                        <button className='MeDoki_continue_btn' onClick={() => setReserved(true)}>
                            {reserved ? 'Reserved (demo only)' : 'Reserve at a pharmacy'}
                        </button>
                    )}
                    <p>Check with a pharmacist first. Follow the leaflet, and do not take two products with the same ingredient.</p>
                </div>
            )}

            <button className='MeDoki_continue_btn' onClick={startAgain}>Start again</button>
        </div>
    );
};

export default Results;
