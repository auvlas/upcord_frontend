import {
    SelectEmojiButton,
    SelectStickerButton,
    SelectGifButton,
    SendButton,
} from "#sender/Button"


function ActionMessage(): JSX.Element {
    return (
        <div
            id="action-message"
        >
            <SelectEmojiButton />
            <SelectStickerButton />
            <SelectGifButton />
            <SendButton />
        </div>
    )
}


export default ActionMessage
