import { useTranslation } from "react-i18next"


function DirectMessage() {
    const { t, i18n } = useTranslation("server")

    return (
        <button
            id="direct-message-btn"
        >
            <img
                id="direct-message-img"
                src="/favicon.svg"
            />
            {t("direct-message")}
        </button>
    )
}

export default DirectMessage
