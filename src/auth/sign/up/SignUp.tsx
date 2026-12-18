import {
    JSX,
    useEffect,
} from "react"

import {
    useAuthSignUpContext,
} from "#auth/AuthContext"

import Sign from "#sign"

import Auth from "#auth"

import GeneralOption from "#signup/GeneralOption"


function SignUpInternal(): JSX.Element {
    const signup = useAuthSignUpContext()

    useEffect(() => {
        signup()
    }, [])

    return (
        <form
            id="signup"
        >
            <Sign
                ns="signup"
                src="/upcord3.svg"
                icon="bi-list-check"
                href="/signup"
            >
                <GeneralOption />
            </Sign>
        </form>
    )
}

function SignUp() {
    return (
        <Auth>
            <SignUpInternal />
        </Auth>
    )
}

export default SignUp
