import {
    useTranslation,
} from "react-i18next"

import "#message/style.css"


function MessagePanel() {
    const { t, i18n } = useTranslation("message")

    return (
        <div
            id="message"
            className="panel"
        >
            <div
                className="header"
            >
                <button
                    className="header-btn"
                >
                    <i
                        className="bi bi-chat icon"
                    />
                    {t("chat-name")}
                </button>
            </div>
        </div>
    )
}

export default MessagePanel
