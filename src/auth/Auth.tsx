import {
    JSX,
    useMemo,
    useState,
    useEffect,
    useCallback,
} from "react"

import {
    Link,
} from "react-router-dom"

import {
    useTranslation,
} from "react-i18next"

import {
    AuthProvider,
    useAuthContext,
} from "#auth/AuthContext"

import SignIn from "#signin"

import SignUp from "#signup"

import selected from "#src/selected"


import "#auth/style.css"


function AuthInternal({ children }): JSX.Element {
    const { t, i18n } = useTranslation("authorization")

    const language: str = useMemo(() => {
        switch (i18n.language) {
            case "en":
                return "en"
            case "ru":
                return "ru"
            default:
                return "en"
        }
    }, [i18n.language])

    const changeLanguage = useCallback(() => {
        i18n.changeLanguage(
            i18n.language === "ru" ? "en" : "ru"
        )
    }, [])

    const auth = useAuthContext()

    return (
        <div
            id="auth"
        >
            <div
                id={auth}
            >
                <Link 
                    id="signin-btn" 
                    to={{
                        pathname: "/signin",
                    }}
                >
                    <i
                        className="bi bi-person icon"
                    />

                    {t("signin")}
                </Link>

                <Link 
                    id="signup-btn"
                    to={{
                        pathname: "/signup",
                    }}
                >
                    <i
                        className="bi bi-person-plus icon"
                    />

                    {t("signup")}
                </Link>

                <button 
                    type="button"
                    id="lang-btn"
                    onClick={changeLanguage}
                >
                    <i
                        className="bi bi-globe2 icon"
                    />

                    {t(language)}
                </button>
            </div>

            {children}
        </div>
    )
}

function Auth({ children }) {
    return (
        <AuthProvider>
            <AuthInternal>
                {children}
            </AuthInternal>
        </AuthProvider>
    )
}

export default Auth
