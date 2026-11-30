import {
    JSX
} from "react"

import Input from "#signin/Input"


function GeneralOption(): JSX.Element {
    return (
        <>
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
        </>
    )
}

export default GeneralOption
