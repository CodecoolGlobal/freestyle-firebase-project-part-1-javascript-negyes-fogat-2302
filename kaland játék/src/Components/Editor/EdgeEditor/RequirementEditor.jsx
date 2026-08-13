import StatRequirementEditor from "./StatRequirementEditor";
import HasItemRequirementEditor from "./HasItemRequirementEditor";


function RequirementEditor({ requirement, onChange }) {

    function changeType(event) {

        const type = event.target.value;

        if(type === "stat") {
            onChange({
                type: "stat",
                stat: "stamina",
                operator: ">=",
                value: 1
            });
        }

        if(type === "hasItem") {
            onChange({
                type: "hasItem",
                itemId: null
            });
        }
    }


    return (
        <div>

            <select
                value={requirement.type}
                onChange={changeType}
            >
                <option value="stat">
                    Stat
                </option>

                <option value="hasItem">
                    Has Item
                </option>
            </select>


            {requirement.type === "stat" &&
                <StatRequirementEditor
                    requirement={requirement}
                    onChange={onChange}
                />
            }


            {requirement.type === "hasItem" &&
                <HasItemRequirementEditor
                    requirement={requirement}
                    onChange={onChange}
                />
            }

        </div>
    );
}

export default RequirementEditor;