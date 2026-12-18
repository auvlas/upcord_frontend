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
}: {
    href?: string,
    children?: ReactNode,
}): JSX.Element {
    return (
        <>
            <a
                id="greeting"
                href={href}
            >
                {children}
            </a>
        </>
    )
}

export default Greeting
