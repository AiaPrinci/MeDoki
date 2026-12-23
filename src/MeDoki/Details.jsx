import './style.css';
import { Link, useOutletContext } from 'react-router-dom';

const Details = () => {
    const { answers, update } = useOutletContext();

    const details = [
        {
            text: "Today",
            id: "01",
        },
        {
            text: "1-3 days",
            id: "02",
        },
        {
            text: "Over 3 days",
            id: "03"
        }
    ];
    
    return (
        <div className='details'>
            <h3>Tell us a <span>bit more</span>.</h3>
            <div className='details_btns'>
                {details.map((detail) => (
                    <div 
                        key={detail.id}
                        onClick={() => update({ timeId: detail.id })} 
                        className='detail_btn glass'
                        style={{
                            backgroundColor: answers.timeId === detail.id ? 'var(--blue)' : undefined,
                            color: answers.timeId === detail.id ? 'var(--white)' : undefined,
                        }}
                    >
                        {detail.text}
                    </div>
                ))}
            </div>
            <label className='pain_label'>
                <span>How bad is it? <strong>{answers.pain}/10</strong></span>
                <input
                    type='range'
                    min='1'
                    max='10'
                    value={answers.pain}
                    onChange={(e) => update({ pain: Number(e.target.value) })}
                />
            </label>
            <Link to="/medoki/warningsigns">
                <button className='MeDoki_continue_btn'>Continue</button>
            </Link>
        </div>
    );
};

export default Details;