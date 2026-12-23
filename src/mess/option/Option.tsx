import {
    useTranslation
} from "react-i18next"

import {
    TabMemberHeader,
    TabEmojiHeader,
    TabStickerHeader,
    TabGifHeader,
} from "#option/TabHeader"


function OptionPanel() {
    const { t, i18n } = useTranslation("option")

    return (
        <div
            id="option"
            className="panel"
        >
            <div
                className="header"
            >
                <TabMemberHeader />
                <TabEmojiHeader />
                <TabStickerHeader />
                <TabGifHeader />
            </div>
        </div>
    )
}

export default OptionPanel
