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
            className="header-btn"
        >
            <i
                className={`bi icon ${icon}`}
            />
            {children}
        </button>
    )
}

function Create(): JSX.Element {
    const { t } = useTranslation("server")

    return (
        <Base
            id="create-btn"
            icon="bi-person-gear"
        >
            {t("create")}
        </Base>
    )
}

function CreateDm(): JSX.Element {
    const { t } = useTranslation("server")

    return (
        <Base
            id="create-dm-btn"
            icon="bi-person-gear"
        >
            {t("create-dm")}
        </Base>
    )
}

function CreateChat(): JSX.Element {
    const { t } = useTranslation("server")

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
    const { t } = useTranslation("server")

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
    const { t } = useTranslation("server")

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
    const { t } = useTranslation("server")

    return (
        <Base
            id="create-server-btn"
            icon="bi-person-gear"
        >
            {t("create-server")}
        </Base>
    )
}

function CreatePanel(): JSX.Element {
    return (
        <div
            id="create-hdr"
            className="header"
        >
            <Create />
            <CreateDm />
            <CreateChat />
            <CreatePublic />
            <CreateCategory />
            <CreateServer />
        </div>
    )
}

export {
    Create,
    CreateDm,
    CreateChat,
    CreatePublic,
    CreateCategory,
    CreateServer,
    CreatePanel,
}

export default CreatePanel
