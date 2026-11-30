import {
    JSX
} from "react"

import {
    Input as InputBase
} from "#src/input"

import type {
    InputProps
} from "#src/input"


function Input(props: InputProps): JSX.Element {
    return (
        <>
            <InputBase
                {...props}
                className={`signin ${props.className ?? ""}`}
                ns={props.ns ?? "signin"}
            />
        </>
    )
}

export default Input
