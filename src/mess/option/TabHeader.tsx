import {
    JSX,
    ReactNode,
} from "react"

import {
    useTranslation,
} from "react-i18next"

import {
    useActiveHeader,
    useMemberHeader,
    useEmojiHeader,
    useStickerHeader,
    useGifHeader,
} from "#option/ActiveHeaderContext"


function TabHeader({
    id,
    mode,
    icon,
    onClick,
    children,
}: {
    id?: string
    mode?: string
    icon?: string
    onClick?: () => void
    children?: ReactNode
}): JSX.Element {
    const active = useActiveHeader()

    return (
        <button
            id={id}
            onClick={onClick}
            className={`header-btn ${
                mode == active ? "active" : ""
            }`}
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
            mode="member"
            onClick={useMemberHeader()}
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
            mode="emoji"
            onClick={useEmojiHeader()}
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
            mode="sticker"
            onClick={useStickerHeader()}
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
            mode="gif"
            onClick={useGifHeader()}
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
