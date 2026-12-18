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
}: {
    icon?: string,
    children?: ReactNode,
}): JSX.Element {
    return (
        <>
            <button
                id="confirm"
                type="submit"
                onFocus={(): void => selected("#confirm")}
                onBlur={unselected}
            >
                <i
                    className={`icon bi ${icon}`}
                />

                {children}
            </button>
        </>
    )
}

export default Confirm
