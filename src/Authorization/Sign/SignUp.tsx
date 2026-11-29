import {
    useTranslation
} from "react-i18next"

import {
    useEffect,
    useState,
    JSX,
    HTMLInputTypeAttribute
} from "react"

import {
    useNavigate
} from "react-router-dom"

import "#src/Authorization/Sign/style.css"

import type {
    StateField,
    InputEvent
} from "#src/Authorization/Sign/types"

import {
    active,
    selected,
    unselected
} from "#src/Authorization/selected"

import {
    Input as InputBase
} from "#src/input"

import type {
    InputProps
} from "#src/input"

import {
    useHash
} from "#src/hooks"


function Input(props: InputProps) {
    return (
        <>
            <InputBase
                {...props}
                className={`signup ${props.className ?? ""}`}
                ns={props.ns ?? "signup"}
            />
        </>
    )
}

export default function SignUp({ ok }: { ok: () => void }): JSX.Element {
    const { t, i18n } = useTranslation("signup")
    const { activeHash } = useHash()
    const navigate = useNavigate()

    useEffect((): void => {
        navigate("/signup", { replace: true })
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
            <form className="signup" onSubmit={handleSubmit}>
                <div className="signup scrolled">
                    <a className="signup logo"
                        href="/"
                        onFocus={(): void => selected("#upcord")}
                        onBlur={selected.unselected}
                    >
                        <img
                            className="signup logo"
                            src="/upcord3.svg"
                        />

                        <h1 className="signup logo">
                            {t("upcord")}
                        </h1>
                    </a>

                    <a className="sign create-acount signup"
                        href="/signup"
                        onFocus={(): void => selected("#create-acount")}
                        onBlur={selected.unselected}
                    >
                        {t("create-acount")}
                    </a>

                    <div className="signup inputs">
                        <Input
                            icon="bi-person"
                            input="visible-name"
                            required
                        />

                        <Input
                            icon="bi-person-check"
                            input="username"
                            required
                        />

                        <Input
                            icon="bi-key"
                            input="password"
                            type="password"
                            required
                        />

                        <Input
                            icon="bi-person-lock"
                            input="confirm-password"
                            type="password"
                            required
                        />

                        <button
                            id="addition-option"
                            type="button"
                            className="signup"
                            onFocus={(): void => selected("#addition-option")}
                            onBlur={unselected}
                        >
                            <i className="signup bi bi-chevron-right icon addition-option"/>
                            {t("addition-option")}
                        </button>

                        <div className="signup inputs-addition-option">
                            <Input
                                icon="bi-person"
                                input="first-name"
                            />

                            <Input
                                icon="bi-person-bounding-box"
                                input="second-name"
                            />

                            <Input
                                icon="bi-person-vcard"
                                input="father-name"
                            />

                            <Input
                                icon="bi-envelope"
                                input="email"
                                type="email"
                            />

                            <Input
                                icon="bi-telephone"
                                input="phone"
                                type="tel"
                            />
                        </div>
                    </div>
                </div>

                <button
                    className="signup confirm"
                    type="submit"
                    onFocus={(): void => selected("#confirm")}
                    onBlur={unselected}
                >
                    <i className="signup bi bi-list-check confirm"/>
                    {t("confirm")}
                </button>
            </form>
        </>
    )
}
