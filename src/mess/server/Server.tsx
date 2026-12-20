import {
    useTranslation
} from "react-i18next"

import DirectMessage from "#server/DirectMessage"
import ServerArray from "#server/Array"
import Profile from "#server/Profile"


function Server() {
    const { t, i18n } = useTranslation("server")

    return (
        <div
            id="server"
            className="panel"
        >
            <DirectMessage />
            <ServerArray />

            <div
                id="mute"
            >
                <button
                    id="mic"
                >
                    <i
                        className="bi bi-mic-mute icon"
                    />
                </button>

                <button
                    id="volume"
                >
                    <i
                        className="bi bi-volume-mute icon"
                    />
                </button>
            </div>

            <button
                id="setting"
            >
                <i
                    className="bi bi-gear icon control setting"
                />
                {t("settings")}
            </button>

            <Profile/>
        </div>
    )
}

export default Server
