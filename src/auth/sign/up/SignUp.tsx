import {
    JSX,
} from "react"

import GeneralOption from "#signup/GeneralOption"

import Sign from "#sign/Sign"


function SignUp({
    ok,
}: {
    ok: () => void,
}): JSX.Element {
    return (
        <>
            <Sign
                ok={ok}
                ns="signup"
                src="/upcord3.svg"
                icon="bi-list-check"
                href="/signup"
                className="signup"
            >
                <GeneralOption/>
            </Sign>
        </>
    )
}

export default SignUp
