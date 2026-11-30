import {
    useState,
    useContext,
    createContext,
    Dispatch,
    SetStateAction
} from "react"


const SpoilerContext = createContext(null)
const SpoilerToggleContext = createContext(null)

function SpoilerProvider({ children }) {
    const [spoiler, setSpoiler]:
            [boolean, Dispatch<SetStateAction<boolean>>]
            = useState<boolean>(false)

    const toggle = (): void => setSpoiler(prev => !prev)

    return (
        <SpoilerContext value={ spoiler }>
            <SpoilerToggleContext value={ toggle }>
                { children }
            </SpoilerToggleContext>
        </SpoilerContext>
    )
}

function useSpoiler() {
    return useContext(SpoilerContext)
}

function useSpoilerToggle() {
    return useContext(SpoilerToggleContext)
}

export {
    SpoilerProvider,
    useSpoiler,
    useSpoilerToggle
}

export default {
    SpoilerProvider,
    useSpoiler,
    useSpoilerToggle
}
