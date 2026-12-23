import {
    useTranslation
} from "react-i18next"

import AddFile from "#sender/AddFile"
import ActionMessage from "#sender/ActionMessage"

import "#sender/style.css"


function Sender() {
    const { t, i18n } = useTranslation("sender")

    return (
        <div
            id="sender"
            className="panel"
        >
            <textarea 
                id="input"
                placeholder={t("greeting")}
            />
            <AddFile />
            <ActionMessage />
        </div>
    )
}


export default Sender
