import {
    useTranslation
} from "react-i18next"

import DirectMessage from "#server/DirectMessage"
import Servers from "#server/Array"
import Profile from "#server/Profile"

import "#server/style.css"


function Server() {
    const { t, i18n } = useTranslation("server")

    return (
        <div
            id="server"
            className="panel"
        >
            <DirectMessage />
            <Servers />

            <button
                id="mute-mic"
            >
                <i
                    className="bi bi-mic-mute icon"
                />
            </button>

            <button
                id="mute-volume"
            >
                <i
                    className="bi bi-volume-mute icon"
                />
            </button>

            <button
                id="setting-btn"
            >
                <i
                    className="bi bi-gear icon"
                />
                {t("settings")}
            </button>

            <Profile/>
        </div>
    )
}

export default Server
