import { useContext, useState, useEffect } from 'react';
import { GameContext } from '../../../Context/GameContext';
import InputField from '../Shared/InputField';

function NodeEditor({ data, onChange, onDelete }) {
    const { gameData } = useContext(GameContext);
    const nodeData = data ? gameData.sections.find((section) => section.id === data.id) : null;
    const [formData, setFormData] = useState(nodeData ?? {});
    const simpleInputFields = [
        { className: 'editor-text', name: 'id', type: 'text', label: 'Node ID (must be unique): ' },
        { className: 'editor-number', name: 'chapter', type: 'number', label: 'Chapter: ' },
        { className: 'editor-text', name: 'title', type: 'text', label: 'Title: ' },
        { className: 'editor-text', name: 'text', type: 'text', label: 'Text: ' },
    ];

    useEffect(() => {
        setFormData(nodeData ?? {});
    }, [nodeData]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: name === 'chapter' ? Number(value) : value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!onChange || !nodeData) return;
        onChange(nodeData.id, formData);
    };

    return (
        <form onSubmit={handleSubmit}>
            {simpleInputFields.map((inputField, index) => (
                <InputField
                    key={index}
                    label={inputField.label}
                    name={inputField.name}
                    type={inputField.type}
                    className={inputField.className}
                    value={formData[inputField.name] ?? ''}
                    onChange={handleChange}
                />
            ))}
            <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                <button type="submit">Save Changes</button>
                {onDelete && nodeData && (
                    <button type="button" onClick={() => onDelete(nodeData.id)}>
                        Delete Node
                    </button>
                )}
            </div>
        </form>
    );
}

export default NodeEditor