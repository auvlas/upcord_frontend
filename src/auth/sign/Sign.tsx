import {
    useEffect,
    JSX
} from "react"

import {
    useTranslation
} from "react-i18next"

import {
    useNavigate
} from "react-router-dom"

import {
    useHash
} from "#src/hooks"

import {
    active
} from "#src/selected"

import Logo from "#sign/Logo"

import Greeting from "#sign/Greeting"

import Confirm from "#sign/Confirm"


import "#sign/style.css"


function Sign({
    ns = "",
    src = "/favicon.ico",
    icon = "",
    href = "/",
    children = null,
}: {
    ns?: string,
    src?: string,
    icon?: string,
    href?: string,
    children?: ReactNode,
}): JSX.Element {
    const { t, i18n } = useTranslation(ns)
    const { activeHash } = useHash()
    const navigate = useNavigate()

    useEffect((): void => {
        navigate(href, { replace: true })
    }, [])

    useEffect((): void => {
        active(activeHash)
    }, [activeHash])

    return (
        <>
            <div
                id="scrolled"
            >
                <Logo
                    id="logo"
                    src={src}
                >
                    {t("logo")}
                </Logo>

                <Greeting
                    href={href}
                >
                    {t("greeting")}
                </Greeting>

                {children}
            </div>

            <Confirm
                icon={icon}
            >
                {t("submit")}
            </Confirm>
        </>
    )
}

export default Sign
