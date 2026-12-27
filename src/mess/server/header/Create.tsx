import {
    JSX,
} from "react"

import {
    useTranslation,
} from "react-i18next"


function Base({
    id,
    icon,
    children,
}: {
    id?: string
    icon?: string
    children?: string
}): JSX.Element {
    return (
        <button
            id={id}
        >
            <i
                className={`bi icon ${icon}`}
            />
            {children}
        </button>
    )
}

function CreateChat(): JSX.Element {
    const { t, i18n } = useTranslation("server")

    return (
        <Base
            id="create-chat-btn"
            icon="bi-person-gear"
        >
            {t("create-chat")}
        </Base>
    )
}

function CreatePublic(): JSX.Element {
    const { t, i18n } = useTranslation("server")

    return (
        <Base
            id="create-public-btn"
            icon="bi-person-gear"
        >
            {t("create-public")}
        </Base>
    )
}

function CreateCategory(): JSX.Element {
    const { t, i18n } = useTranslation("server")

    return (
        <Base
            id="create-category-btn"
            icon="bi-person-gear"
        >
            {t("create-category")}
        </Base>
    )
}

function CreateServer(): JSX.Element {
    const { t, i18n } = useTranslation("server")

    return (
        <Base
            id="create-server-btn"
            icon="bi-person-gear"
        >
            {t("create-server")}
        </Base>
    )
}

function Create(): JSX.Element {
    return (
        <div
            id="create-hdr"
        >
            <CreateChat />
            <CreatePublic />
            <CreateCategory />
            <CreateServer />
        </div>
    )
}

export {
    CreateChat,
    CreatePublic,
    CreateCategory,
    CreateServer,
    Create,
}

export default Create
