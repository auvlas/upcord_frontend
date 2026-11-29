import { HTMLInputTypeAttribute } from "react"
import { useTranslation } from "react-i18next"
import selected from "#src/Authorization/selected"

type InputProps = {
    icon:       string,
    input:      string,
    ns?:        string,
    type?:      HTMLInputTypeAttribute,
    required?:  boolean,
    className?: string
}

function Input({
    icon,
    input,
    ns        = "",
    type      = "text",
    required  = false,
    className = ""
}: InputProps) {
    const { t, i18n } = useTranslation(ns)

    return (
        <>
            <div className={`input ${className}`}>
                <i className={`input bi icon ${icon} ${className}`}/>

                <input 
                    id={input}
                    type={type}
                    className={`input ${className}`}
                    onFocus={(): void => selected.selected(input)}
                    onBlur={selected.unselected}
                    placeholder={t(`input-${input}`)}
                    required={required}
                />
            </div>
        </>
    )
}

export {
    Input
}

export type {
    InputProps
}
