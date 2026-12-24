import {
    useTranslation,
} from "react-i18next"

import "#chat/style.css"


function ChatPanel() {
    const { t, i18n } = useTranslation("chat")

    return (
        <div
            id="chat"
            className="panel"
        >
            <div
                className="header"
            >
                <button
                    className="header-btn"
                >
                    <i
                        className="bi bi-layers icon"
                    />
                    {t("server-name")}
                </button>
            </div>
        </div>
    )
}

export default ChatPanel
