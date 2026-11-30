import {
    JSX
} from "react"

import {
    useSpoiler
} from "#src/spoiler"

import Input from "#signup/Input"


function AdditionOption(): JSX.Element {
    const spoiler = useSpoiler()

    if (!spoiler) return null

    return (
        <>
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
        </>
    )
}

export default AdditionOption
