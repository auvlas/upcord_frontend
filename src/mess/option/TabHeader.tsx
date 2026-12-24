import {
    JSX,
    ReactNode,
} from "react"

import {
    useTranslation,
} from "react-i18next"

import {
    useActiveHeader,
} from "#option/ActiveHeaderContext"


function TabHeader({
    id,
    icon,
    children,
}: {
    id: string
    icon: string
    children: ReactNode
}): JSX.Element {
    const active = useActiveHeader()

    return (
        <button
            id={id}
            className={`header-btn ${id == active ? "active" : ""}`}
        >
            <i
                className={`bi ${icon} icon`}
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
            icon="bi-people"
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
            icon="bi-emoji-smile"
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
            icon="bi-car-front"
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
            icon="bi-filetype-gif"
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
