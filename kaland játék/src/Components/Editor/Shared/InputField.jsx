import React from "react";

function InputField(props) {
    const className = props.className
    const type = props.type
    const label = props.label
    const name = props.name
    const required = props.required
    const value = props.value
    const onChange = props.onChange

    return (
        <div className={className}>
            <label>
                {label}
            </label>
            <input type={type} name={name} required={true} value={value} onChange={onChange}/>
        </div>
    );

}

export default InputField;