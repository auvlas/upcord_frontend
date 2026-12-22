import {
    JSX,
    Node,
} from "react"

import {
    useTranslation,
} from "react-i18next"


function TabHeader({
    id,
    children,
}: {
    id: string
    children: Node
}): JSX.Element {
    return (
        <button
            id={id}
            className="header-btn"
        >
            <i
                className="bi bi-people icon"
            />
            {children}
        </button>
    )
}

function TabMemberHeader(): JSX.Element {
    const { t, i18n } = useTranslation("option")

    return (
        <TabHeader
            id="member-hdr"
        >
            {t("tab-member")}
        </TabHeader>
    )
}

function TabEmojiHeader(): JSX.Element {
    const { t, i18n } = useTranslation("option")

    return (
        <TabHeader
            id="emoji-hdr"
        >
            {t("tab-emoji")}
        </TabHeader>
    )
}

function TabStickerHeader(): JSX.Element {
    const { t, i18n } = useTranslation("option")

    return (
        <TabHeader
            id="sticker-hdr"
        >
            {t("tab-sticker")}
        </TabHeader>
    )
}

function TabGifHeader(): JSX.Element {
    const { t, i18n } = useTranslation("option")

    return (
        <TabHeader
            id="gif-hdr"
        >
            {t("tab-gif")}
        </TabHeader>
    )
}

export {
    TabMemberHeader,
    TabEmojiHeader,
    TabStickerHeader,
    TabGifHeader,
}

export default {
    TabMemberHeader,
    TabEmojiHeader,
    TabStickerHeader,
    TabGifHeader,
}
