import {
    useEffect
} from "react"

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
            <Server />
            <Chat />
            <Message />
            <Option />
            <Sender />
        </div>
    )
}

export default Messenger
