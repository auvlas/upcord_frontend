import {
    JSX,
} from "react"

import {
    useTranslation,
} from "react-i18next"


function SettingBase(): JSX.Element {
    const { t, i18n } = useTranslation("server")

    return (
        <button
            id="setting-btn"
            className="header-btn"
        >
            <i
                className="bi bi-gear icon"
            />
            {t("settings")}
        </button>
    )
}

function Profile(): JSX.Element {
    const { t, i18n } = useTranslation("server")

    return (
        <button
            id="profile-btn"
            className="header-btn"
        >
            <i
                className="bi bi-person-gear icon"
            />
            {t("your-profile")}
        </button>
    )
}

function Setting(): JSX.Element {
    return (
        <div
            id="setting-hdr"
            className="header"
        >
            <SettingBase />
            <Profile />
        </div>
    )
}

export {
    SettingBase,
    Profile,
    Setting,
}

export default Setting
