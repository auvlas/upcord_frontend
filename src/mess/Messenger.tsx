import {
    useEffect,
} from "react"

import {
    ActiveOptionProvider,
} from "#option/ActiveOptionContext"

import Server from "#server"
import Chat from "#chat"
import Message from "#message"
import Option from "#option"
import Sender from "#sender"

import "#mess/style.css"


function Messenger() {
    return (
        <div
            id="mess"
        >
            <ActiveOptionProvider>
                <Server />
                <Chat />
                <Message />
                <Option />
                <Sender />
            </ActiveOptionProvider>
        </div>
    )
}

export default Messenger
