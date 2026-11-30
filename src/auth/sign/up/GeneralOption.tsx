import {
    JSX
} from "react"

import {
    SpoilerProvider
} from "#src/spoiler"

import Input from "#signup/Input"

import AdditionOptionButton from "#signup/AdditionOptionButton"

import AdditionOption from "#signup/AdditionOption"


function GeneralOption(): JSX.Element {
    return (
        <>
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

                <SpoilerProvider>
                    <AdditionOptionButton/>
                    <AdditionOption/>
                </SpoilerProvider>
            </div>
        </>
    )
}

export default GeneralOption
