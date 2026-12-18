import {
    JSX,
    useEffect
} from "react"

import {
    useAuthSignInContext,
} from "#auth/AuthContext"

import GeneralOption from "#signin/GeneralOption"

import Sign from "#sign"

import Auth from "#auth"


function SignInInternal(): JSX.Element {
    const signin = useAuthSignInContext()

    useEffect(() => {
        signin()
    }, [])

    return (
        <form
            id="signin"
        >
            <Sign
                ns="signin"
                src="/favicon.svg"
                icon="bi-person-check-fill"
                href="/signin"
            >
                <GeneralOption />
            </Sign>
        </form>
    )
}

function SignIn(): JSX.Element {
    return (
        <Auth>
            <SignInInternal />
        </Auth>
    )
}

export default SignIn
