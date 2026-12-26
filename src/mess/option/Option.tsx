import {
    useTranslation,
} from "react-i18next"

import {
    ActiveOptionProvider,
} from "#option/ActiveOptionContext.tsx"

import {
    TabMemberHeader,
    TabEmojiHeader,
    TabStickerHeader,
    TabGifHeader,
} from "#option/TabHeader"

import "#option/style.css"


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
                <ActiveOptionProvider>
                    <TabMemberHeader />
                    <TabEmojiHeader />
                    <TabStickerHeader />
                    <TabGifHeader />
                </ActiveOptionProvider>
            </div>
        </div>
    )
}

export default OptionPanel
