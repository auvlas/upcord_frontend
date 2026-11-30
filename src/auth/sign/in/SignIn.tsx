import {
    JSX,
} from "react"

import GeneralOption from "#signin/GeneralOption"

import Sign from "#sign/Sign"


function SignIn({
    ok,
}: {
    ok: () => void,
}): JSX.Element {
    return (
        <>
            <Sign
                ok={ok}
                ns="signin"
                src="/favicon.svg"
                icon="bi-person-check-fill"
                href="/signin"
                className="signin"
            >
                <GeneralOption/>
            </Sign>
        </>
    )
}

export default SignIn
