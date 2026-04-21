import React from "react";

function Input({
    type = "text",
    placeholder = "",
    value,
    onChange,
    className = "",
    rows,
    required = false
}) {
    if (type === "textarea") {
        return (
            <textarea
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className={`input ${className}`}
                rows={rows}
                required={required}
            />
        );
    }

    return (
        <input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className={`input ${className}`}
            required={required}
        />
    );
}

export default Input;