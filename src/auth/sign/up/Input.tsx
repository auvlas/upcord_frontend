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
                className={`signup ${props.className ?? ""}`}
                ns={props.ns ?? "signup"}
            />
        </>
    )
}

export default Input
