import InputField from "../InputField";
import RequirementList from "./RequirementList";

function EdgeEditor({ choice, onChange }) {
    console.log(choice)
    return (
        <>
            <InputField q
                label="Text: "
                name="text"
                type="text"
                className="editor-text"
                value={choice.text}
                onChange = {event =>
                    onChange({
                        ...choice,
                        text: event.target.value
                    })}
                />
            {choice.requirements && <RequirementList
                requirements={choice.requirements}
                onChange={requirements =>
                    onChange({
                        ...choice,
                        requirements
                    })
                }
            />}


            {/* <EffectList
                effects={choice.effects}
                onChange={effects =>
                    onChange({
                        ...choice,
                        effects
                    })
                }
            /> */}
        </>
    );
}

export default EdgeEditor;