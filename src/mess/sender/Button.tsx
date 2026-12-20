function Button({
    id,
    icon,
}: {
    id: string
    icon: string
}): JSX.Element {
    return (
        <button
            id={id}
        >
            <i
                className={`bi icon ${icon}`}
            />
        </button>
    )
}

function AddButton(): JSX.Element {
    return (
        <Button
            id="any"
            icon="bi-file-earmark-plus"
        />
    )
}

function AddImageButton(): JSX.Element {
    return (
        <Button
            id="image"
            icon="bi-file-earmark-image"
        />
    )
}

function AddDocumentButton(): JSX.Element {
    return (
        <Button
            id="document"
            icon="bi-file-earmark-word"
        />
    )
}

function AddVidioButton(): JSX.Element {
    return (
        <Button
            id="vidio"
            icon="bi-file-earmark-play"
        />
    )
}

function AddAudioButton(): JSX.Element {
    return (
        <Button
            id="audio"
            icon="bi-file-earmark-music"
        />
    )
}

function AddTableButton(): JSX.Element {
    return (
        <Button
            id="table"
            icon="bi-file-earmark-spreadsheet"
        />
    )
}

function AddCodeButton(): JSX.Element {
    return (
        <Button
            id="code"
            icon="bi-file-earmark-code"
        />
    )
}

function AddMdFileButton(): JSX.Element {
    return (
        <Button
            id="md"
            icon="bi-filetype-md"
        />
    )
}

function SelectEmojiButton(): JSX.Element {
    return (
        <Button
            id="emoji"
            icon="bi-emoji-smile"
        />
    )
}

function SelectStickerButton(): JSX.Element {
    return (
        <Button
            id="sticker"
            icon="bi-car-front"
        />
    )
}

function SelectGifButton(): JSX.Element {
    return (
        <Button
            id="gif"
            icon="bi-filetype-gif"
        />
    )
}

function SendButton(): JSX.Element {
    return (
        <Button
            id="send"
            icon="bi-send-fill"
        />
    )
}


export {
    AddButton,
    AddImageButton,
    AddDocumentButton,
    AddVidioButton,
    AddAudioButton,
    AddTableButton,
    AddCodeButton,
    AddMdFileButton,
    SelectEmojiButton,
    SelectStickerButton,
    SelectGifButton,
    SendButton,
}

export default {
    AddButton,
    AddImageButton,
    AddDocumentButton,
    AddVidioButton,
    AddAudioButton,
    AddTableButton,
    AddCodeButton,
    AddMdFileButton,
    SelectEmojiButton,
    SelectStickerButton,
    SelectGifButton,
    SendButton,
}
