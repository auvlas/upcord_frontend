import { useTranslation } from "react-i18next"


function OptionPanel() {
    const { t, i18n } = useTranslation("option")

    return (
        <>
            <div
                id="option"
                className="panel"
            >
                <div
                    className="header"
                >
                    <button
                        id="member"
                        className="header-btn"
                    >
                        <i
                            className="bi bi-people icon"/>
                        {t("tab-member")}
                    </button>
                    <button className="header option emoji">
                        <i className="bi bi-emoji-smile icon header option emoji"/>
                        {t("tab-emoji")}
                    </button>
                    <button className="header option sticker">
                        <i className="bi bi-car-front icon header option sticker"/>
                        {t("tab-sticker")}
                    </button>
                    <button className="header option gif">
                        <i className="bi bi-filetype-gif icon header option gif"/>
                        {t("tab-gif")}
                    </button>
                </div>
            </div>
        </>
    )
}

export default OptionPanel
