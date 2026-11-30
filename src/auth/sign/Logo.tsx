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
        <>
            <a
                id="logo"
                className={`logo ${className}`}
                href={href}
                onFocus={(): void => selected("#logo")}
                onBlur={selected.unselected}
            >
                <img
                    className={`logo ${className}`}
                    src={src}
                />

                <h1
                    className={`logo ${className}`}
                >
                    {children}
                </h1>
            </a>
        </>
    )
}

export default Logo
