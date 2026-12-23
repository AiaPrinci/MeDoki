import './style.css';
import { Link, useOutletContext } from 'react-router-dom';

const WarningSigns = () => {
    const { answers, update } = useOutletContext();
    const selectedIds = answers.warningIds;

    const handleClick = (id) => {
        update({
            warningIds: selectedIds.includes(id)
                ? selectedIds.filter((selectedId) => selectedId !== id)
                : [...selectedIds, id],
        });
    };

    const warningsigns = [
        {
            name: "Trouble breathing",
            id: "01"
        },
        {
            name: "Chest pain",
            id: "02"
        },
        {
            name: "Fainting or confusion",
            id: "03"
        },
        {
            name: "Stiff neck",
            id: "04"
        },
        {
            name: "Sudden severe pain",
            id: "05"
        },
    ];

    return (
        <div className='warningsigns'>
            <h3>Any of these <span>warning signs</span>?</h3>
            <p>Tick any that apply. If none, just continue.</p>
            <div className='warningsigns_container'>
                {warningsigns.map((warning) => {
                    const isSelected = selectedIds.includes(warning.id);

                    return (
                        <div
                            key={warning.id}
                            id={warning.id}
                            onClick={() => handleClick(warning.id)}
                            style={{
                                backgroundColor: isSelected ? 'var(--blue)' : undefined,
                                color: isSelected ? 'var(--white)' : undefined,
                            }}
                            className='warningsign glass'
                        >
                            <p>{warning.name}</p>
                        </div>
                    );
                })}
            </div>
            <Link to="/medoki/results">
                <button className='MeDoki_continue_btn'>Continue</button>
            </Link>
        </div>
    );
};

export default WarningSigns;