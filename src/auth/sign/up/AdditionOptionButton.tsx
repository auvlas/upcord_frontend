import {
    JSX
} from "react"

import {
    useTranslation
} from "react-i18next"

import {
    selected,
    unselected
} from "#src/selected"

import {
    useSpoiler,
    useSpoilerToggle
} from "#src/spoiler"


function AdditionOptionButton({ children }): JSX.Element {
    const { t, i18n } = useTranslation("signup")
    const spoiler = useSpoiler()
    const toggle = useSpoilerToggle()

    return (
        <>
            <button
                id="addition-option"
                type="button"
                className="signup"
                onFocus={(): void => selected("#addition-option")}
                onBlur={unselected}
                onClick={toggle}
            >
                <i className={`signup bi ${
                        spoiler ? "bi-chevron-down"
                            : "bi-chevron-right"
                        } icon addition-option`}/>
                {t("addition-option")}
            </button>
        </>
    )
}

export default AdditionOptionButton
