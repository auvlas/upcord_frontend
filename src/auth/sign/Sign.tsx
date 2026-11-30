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
    ok,
    ns = "",
    src = "/favicon.ico",
    icon = "",
    href = "/",
    children = null,
    className = ""
}: {
    ok: () => void,
    ns?: string,
    src?: string,
    icon?: string,
    href?: string,
    children?: ReactNode,
    className?: string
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

    const handleSubmit: (InputEvent) => void
            = (event: InputEvent): void => {
        event.preventDefault()
        
        ok()
    }

    return (
        <>
            <form className={className} onSubmit={handleSubmit}>
                <div className={`scrolled ${className}`}>
                    <Logo
                        className={className}
                        src={src}
                    >
                        {t("logo")}
                    </Logo>

                    <Greeting
                        className={className}
                        href={href}
                    >
                        {t("greeting")}
                    </Greeting>

                    {children}
                </div>

                <Confirm
                    icon={icon}
                    className={className}
                >
                    {t("submit")}
                </Confirm>
            </form>
        </>
    )
}

export default Sign
