import {
    useTranslation
} from "react-i18next"

import Header from "#server-hdr"
import ServerList from "#server/ServerList"

import "#server/style.css"


function Server() {
    const { t, i18n } = useTranslation("server")

    return (
        <div
            id="server"
            className="panel"
        >
            <Header />
            <ServerList />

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
        </div>
    )
}

export default Server
