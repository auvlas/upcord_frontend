import {
    useTranslation
} from "react-i18next"

import {
    useEffect,
    useState,
    JSX
} from "react"

import {
    useNavigate
} from "react-router-dom"

import type {
    StateField,
    InputEvent
} from "#src/Authorization/Sign/types"

import selected from "#src/Authorization/selected"

import {
    useHash
} from "#src/hooks"

import {
    Input as InputBase
} from "#src/input"

import type {
    InputProps
} from "#src/input"


import "#src/Authorization/Sign/style.css"


function Input(props: InputProps) {
    return (
        <>
            <InputBase
                {...props}
                className={`sign signin ${props.className ?? ""}`}
                ns={props.ns ?? "signin"}
            />
        </>
    )
}

export default function SignIn({ ok }: { ok: () => void }): JSX.Element {
    const { t, i18n } = useTranslation("signin")
    const { activeHash } = useHash()
    const navigate = useNavigate()

    useEffect(() => {
        navigate("/signin", { replace: true })
    }, [navigate])

    useEffect((): void => {
        selected.active(activeHash)
    }, [activeHash])

    const handleSubmit: (InputEvent) => void
            = (event: InputEvent): void => {
        event.preventDefault()
        
        ok()
    }

    return (
        <>
            <form className="signin" onSubmit={handleSubmit}>
                <div className="signin scrolled">
                    <a className="signin logo"
                        href="/"
                        onFocus={selected.upcord}
                        onBlur={selected.unselected}
                    >
                        <img
                            className="signin logo"
                            src="/favicon.svg"
                        />

                        <h1 className="signin logo">
                            {t("upcord")}
                        </h1>
                    </a>

                    <a className="signin login-acount"
                        href="/signin"
                        onFocus={selected.createAcount}
                        onBlur={selected.unselected}
                    >
                        {t("login-acount")}
                    </a>

                    <div className="signin inputs">
                        <Input
                            icon="bi-person"
                            input="username"
                            required
                        />

                        <Input
                            icon="bi-key"
                            input="password"
                            type="password"
                            required
                        />
                    </div>
                </div>

                <button
                    className="signin confirm"
                    type="submit"
                    onFocus={selected.confirm}
                    onBlur={selected.unselected}
                >
                    <i className="signin bi bi-person-check-fill confirm"></i>
                    {t("confirm")}
                </button>
            </form>
        </>
    )
}
