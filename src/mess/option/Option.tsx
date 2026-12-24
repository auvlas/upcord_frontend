import {
    useTranslation,
} from "react-i18next"

import {
    ActiveHeaderProvider,
} from "#option/ActiveHeaderContext.tsx"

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
                <ActiveHeaderProvider>
                    <TabMemberHeader />
                    <TabEmojiHeader />
                    <TabStickerHeader />
                    <TabGifHeader />
                </ActiveHeaderProvider>
            </div>
        </div>
    )
}

export default OptionPanel
