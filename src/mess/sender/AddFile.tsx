import {
    AddButton,
    AddImageButton,
    AddDocumentButton,
    AddVidioButton,
    AddAudioButton,
    AddTableButton,
    AddCodeButton,
    AddMdFileButton,
} from "#sender/Button"


function AddFile(): JSX.Element {
    return (
        <div
            id="add-file"
        >
            <AddButton />
            <AddImageButton />
            <AddDocumentButton />
            <AddVidioButton />
            <AddAudioButton />
            <AddTableButton />
            <AddCodeButton />
            <AddMdFileButton />
        </div>
    )
}


export default AddFile
