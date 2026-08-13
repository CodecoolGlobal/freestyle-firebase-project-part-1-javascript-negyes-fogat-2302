import { useContext } from 'react';
import { GameContext } from '../../../Context/GameContext';

function HasItemRequirementEditor({ requirement, onChange }) {
    const { gameData } = useContext(GameContext);

    return (
        <select
            value={requirement.itemId ?? ''}
            onChange={(e) =>
                onChange({
                    ...requirement,
                    itemId: e.target.value === '' ? null : e.target.value,
                })
            }
        >
            <option value="">None</option>
            {gameData?.items?.map((item) => (
                <option key={item.id} value={item.id}>{item.name}</option>
            ))}
        </select>
    );
}

export default HasItemRequirementEditor;