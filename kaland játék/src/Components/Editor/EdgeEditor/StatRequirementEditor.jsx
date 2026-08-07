function StatRequirementEditor({ requirement, onChange }) {

    return (
        <>
            <select
                value={requirement.stat}
                onChange={e =>
                    onChange({
                        ...requirement,
                        stat: e.target.value
                    })
                }
            >
                <option value="stamina">
                    Stamina
                </option>

                <option value="strength">
                    Strength
                </option>
            </select>


            <select
                value={requirement.operator}
                onChange={e =>
                    onChange({
                        ...requirement,
                        operator: e.target.value
                    })
                }
            >
                <option value=">=">
                    {'>='}
                </option>

                <option value="=">
                    {'='}
                </option>

                <option value="<=">
                    {'<='}
                </option>
            </select>


            <input
                type="number"
                value={requirement.value}
                onChange={e =>
                    onChange({
                        ...requirement,
                        value: Number(e.target.value)
                    })
                }
            />

        </>
    );
}

export default StatRequirementEditor;