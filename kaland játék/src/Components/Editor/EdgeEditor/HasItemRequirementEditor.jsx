function HasItemRequirementEditor({ requirement, onChange }) {

    return (
        <input
            type="text"
            placeholder="Item ID"
            value={requirement.itemId}
            onChange={e =>
                onChange({
                    ...requirement,
                    itemId: e.target.value
                })
            }
        />
    );
}

export default HasItemRequirementEditor;