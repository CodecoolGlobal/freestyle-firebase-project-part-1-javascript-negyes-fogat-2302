import RequirementEditor from "./RequirementEditor";

function RequirementList({ requirements, onChange }) {

    function updateRequirement(index, value) {
        const updated = [...requirements];
        updated[index] = value;
        onChange(updated);
    }


    function removeRequirement(index) {
        onChange(
            requirements.filter((requirement, i) => i !== index)
        );
    }


    function addRequirement() {
        onChange([
            ...requirements,
            {
                type: "hasItem",
                itemId: null
            }
        ]);
    }


    return (
        <div>

            {requirements.map((requirement, index) =>
                <div key={index}>
                    <RequirementEditor
                        requirement={requirement}
                        onChange={(value) =>
                            updateRequirement(index, value)
                        }
                    />

                    <button
                        onClick={() => removeRequirement(index)}
                    >
                        Remove
                    </button>
                </div>
            )}

            <button onClick={addRequirement}>
                + Requirement
            </button>

        </div>
    );
}

export default RequirementList;