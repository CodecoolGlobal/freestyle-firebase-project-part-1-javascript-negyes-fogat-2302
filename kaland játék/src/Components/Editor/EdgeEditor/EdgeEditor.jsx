import InputField from '../Shared/InputField';
import RequirementList from './RequirementList';
import { useContext } from 'react';
import { GameContext } from '../../../Context/GameContext';

function EdgeEditor({ choice, onChange, onDelete }) {
    const { gameData } = useContext(GameContext);
    const updateChoice = (changes) => {
        onChange({
            ...choice,
            ...changes,
        });
    };

    const updateEffect = (index, newEffect) => {
        const nextEffects = [...(choice.effects ?? [])];
        nextEffects[index] = newEffect;
        updateChoice({ effects: nextEffects });
    };

    const removeEffect = (index) => {
        const nextEffects = (choice.effects ?? []).filter((_, i) => i !== index);
        updateChoice({ effects: nextEffects });
    };

    const addEffect = () => {
        updateChoice({
            effects: [
                ...(choice.effects ?? []),
                { type: 'stat', stat: 'stamina', value: 0 },
            ],
        });
    };

    const changeEffectType = (index, type) => {
        const updated = { type };
        if (type === 'stat') {
            updated.stat = 'stamina';
            updated.value = 0;
        } else {
            updated.itemId = null;
        }
        updateEffect(index, { ...choice.effects[index], ...updated });
    };

    return (
        <>
            <InputField
                label="Text: "
                name="text"
                type="text"
                className="editor-text"
                value={choice.text}
                onChange={(event) =>
                    updateChoice({
                        text: event.target.value,
                    })
                }
            />
            {choice.requirements && (
                <RequirementList
                    requirements={choice.requirements}
                    onChange={(requirements) =>
                        updateChoice({
                            requirements,
                        })
                    }
                />
            )}
            <div style={{ marginTop: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <strong>Effects</strong>
                    <button type="button" onClick={addEffect}>
                        + Effect
                    </button>
                </div>
                {(choice.effects ?? []).map((effect, index) => (
                    <div key={index} style={{ marginTop: '8px', border: '1px solid #ccc', padding: '8px' }}>
                        <select
                            value={effect.type}
                            onChange={(e) => changeEffectType(index, e.target.value)}
                        >
                            <option value="stat">Stat</option>
                            <option value="addItem">Add Item</option>
                            <option value="removeItem">Remove Item</option>
                        </select>
                        {effect.type === 'stat' ? (
                            <>
                                <select
                                    value={effect.stat}
                                    onChange={(e) => updateEffect(index, { ...effect, stat: e.target.value })}
                                >
                                    <option value="skill">Skill</option>
                                    <option value="stamina">Stamina</option>
                                    <option value="luck">Luck</option>
                                    <option value="gold">Gold</option>
                                </select>
                                <input
                                    type="number"
                                    value={effect.value}
                                    onChange={(e) => updateEffect(index, { ...effect, value: Number(e.target.value) })}
                                />
                            </>
                        ) : (
                            <select
                                value={effect.itemId ?? ''}
                                onChange={(e) => updateEffect(index, { ...effect, itemId: e.target.value === '' ? null : e.target.value })}
                            >
                                <option value="">None</option>
                                {gameData?.items?.map((item) => (
                                    <option key={item.id} value={item.id}>{item.name}</option>
                                ))}
                            </select>
                        )}
                        <button type="button" onClick={() => removeEffect(index)}>
                            Remove
                        </button>
                    </div>
                ))}
            </div>
            {onDelete && (
                <button type="button" onClick={onDelete} style={{ marginTop: '12px' }}>
                    Delete Choice
                </button>
            )}
        </>
    );
}

export default EdgeEditor;