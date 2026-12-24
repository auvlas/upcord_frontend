import {
    useState,
    useContext,
    useCallback,
    createContext,
    ReactNode,
} from "react"


const ActiveHeaderContext = createContext(null)

function useActiveHeader() {
    return useContext(ActiveHeaderContext).active
}

function useActiveMember() {
    return useContext(ActiveHeaderContext).member
}

function useActiveEmoji() {
    return useContext(ActiveHeaderContext).emoji
}

function useActiveSticker() {
    return useContext(ActiveHeaderContext).sticker
}

function useActiveGif() {
    return useContext(ActiveHeaderContext).gif
}

function ActiveHeaderProvider({
    children,
}: {
    children: ReactNode
}) {
    const [active, setActive] = useState("member-hdr")

    const member = useCallback(() => {
        setActive("member-hdr")
    }, [])

    const emoji = useCallback(() => {
        setActive("emoji-hdr")
    })

    const sticker = useCallback(() => {
        setActive("sticker-hdr")
    })

    const gif = useCallback(() => {
        setActive("gif-hdr")
    })

    return (
        <ActiveHeaderContext.Provider
            value={{
                active,
                member,
                emoji,
                sticker,
                gif,
            }}>
            {children}
        </ActiveHeaderContext.Provider>
    )
}

export {
    useActiveHeader,
    useActiveMember,
    useActiveEmoji,
    useActiveSticker,
    useActiveGif,
    ActiveHeaderProvider,
}

export default {
    useActiveHeader,
    useActiveMember,
    useActiveEmoji,
    useActiveSticker,
    useActiveGif,
    ActiveHeaderProvider,
}
