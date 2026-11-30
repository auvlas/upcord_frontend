import {
    ReactNode
} from "react"

import {
    selected,
    unselected
} from "#src/selected"


function Greeting({
    href = "/",
    children = null,
    className = ""
}: {
    href?: string,
    children?: ReactNode,
    className?: string
}): JSX.Element {
    return (
        <>
            <a
                className={`greeting ${className}`}
                href={href}
                onFocus={(): void => selected("#greeting")}
                onBlur={selected.unselected}
            >
                {children}
            </a>
        </>
    )
}

export default Greeting
