import {
    useMemberOption,
    useEmojiOption,
    useStickerOption,
    useGifOption,
} from "#option/ActiveOptionContext"


function Button({
    id,
    icon,
    onClick,
}: {
    id: string
    icon: string
    onClick: string
}): JSX.Element {
    return (
        <button
            id={id}
            onClick={onClick}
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

function SelectMemberButton(): JSX.Element {
    const action = useMemberOption()

    return (
        <Button
            id="emoji"
            icon="bi-people"
            onClick={action}
        />
    )
}

function SelectEmojiButton(): JSX.Element {
    const action = useEmojiOption()

    return (
        <Button
            id="emoji"
            icon="bi-emoji-smile"
            onClick={action}
        />
    )
}

function SelectStickerButton(): JSX.Element {
    const action = useStickerOption()

    return (
        <Button
            id="sticker"
            icon="bi-car-front"
            onClick={action}
        />
    )
}

function SelectGifButton(): JSX.Element {
    const action = useGifOption()

    return (
        <Button
            id="gif"
            icon="bi-filetype-gif"
            onClick={action}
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
    SelectMemberButton,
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
    SelectMemberButton,
    SelectEmojiButton,
    SelectStickerButton,
    SelectGifButton,
    SendButton,
}
