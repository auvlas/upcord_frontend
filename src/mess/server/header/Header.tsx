import DirectMessage from "#server-hdr/DirectMessage"
import Setting from "#server-hdr/Setting"
import Create from "#server-hdr/Create"

import "#server-hdr/style.css"


function HeaderServer(): JSX.Element {
    return (
        <div
            id="server-hdr"
            className="header"
        >
            <DirectMessage />
            <Setting />
            <Create />
        </div>
    )
}

export default HeaderServer
