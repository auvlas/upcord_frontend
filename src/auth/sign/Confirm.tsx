import {
    ReactNode
} from "react"

import {
    selected,
    unselected
} from "#src/selected"


function Confirm({
    icon = "",
    children = null,
    className = ""
}: {
    icon?: string,
    children?: ReactNode,
    className?: string
}): JSX.Element {
    return (
        <>
            <button
                id="confirm"
                className={`confirm ${className}`}
                type="submit"
                onFocus={(): void => selected("#confirm")}
                onBlur={unselected}
            >
                <i
                    className={`confirm icon bi ${icon} ${className}`}
                />

                {children}
            </button>
        </>
    )
}

export default Confirm
