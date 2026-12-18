import {
    ReactNode
} from "react"

import {
    selected,
    unselected
} from "#src/selected"


function Logo({
    src = "/favicon.ico",
    href = "/",
    children = null,
    className = ""
}: {
    src?: string,
    href?: string,
    children?: ReactNode,
    className?: string
}): JSX.Element {
    return (
        <a
            id="logo"
            href={href}
        >
            <img
                src={src}
            />

            <h1>
                {children}
            </h1>
        </a>
    )
}

export default Logo
