import './style.css';
import symptoms from './symptoms.json';
import { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';

const Symptoms = () => {
    const [search, setSearch] = useState('');
    const { answers, update } = useOutletContext();
    const selectedIds = answers.symptomIds;

    const handleClick = (id) => {
        update({
            symptomIds: selectedIds.includes(id)
                ? selectedIds.filter((selectedId) => selectedId !== id)
                : [...selectedIds, id],
        });
    };

    const filteredSymptoms = symptoms.filter((symptom) =>
        symptom.name.toLowerCase().includes(search.trim().toLowerCase())
    );

    return (
        <div className='symptoms_container'>
            <h3>What are your <span>symptoms</span>?</h3>
            <div className='MeDoki_search_input_container glass'>
                <svg
                    className='search_icon'
                    width='18'
                    height='18'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2.2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                >
                    <circle cx='11' cy='11' r='8' />
                    <line x1='21' y1='21' x2='16.65' y2='16.65' />
                </svg>
                <input
                    type='text'
                    className='inner_home_input'
                    placeholder='Search symptoms, e.g. cough, headache, mild fever...'
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>
            <div className='symptoms_grid'>
                {filteredSymptoms.map((symptom) => {
                    const isSelected = selectedIds.includes(symptom.id);

                    return (
                        <div
                            key={symptom.id}
                            id={symptom.id}
                            onClick={() => handleClick(symptom.id)}
                            style={{
                                backgroundColor: isSelected ? 'var(--blue)' : undefined,
                                color: isSelected ? 'var(--white)' : undefined,
                            }}
                            className='symptom_box glass'
                        >
                            <p>{symptom.name}</p>
                        </div>
                    );
                })}
            </div>
            {selectedIds.length > 0 ? (
                <Link to='/medoki/details'>
                    <button className='MeDoki_continue_btn'>Continue</button>
                </Link>
            ) : (
                <button className='MeDoki_continue_btn' disabled>Continue</button>
            )}
        </div>
    );
};

export default Symptoms;