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

function useMemberHeader() {
    return useContext(ActiveHeaderContext).member
}

function useEmojiHeader() {
    return useContext(ActiveHeaderContext).emoji
}

function useStickerHeader() {
    return useContext(ActiveHeaderContext).sticker
}

function useGifHeader() {
    return useContext(ActiveHeaderContext).gif
}

function ActiveHeaderProvider({
    children,
}: {
    children: ReactNode
}) {
    const [active, setActive] = useState("member")

    const member = useCallback(() => {
        setActive("member")
    }, [])

    const emoji = useCallback(() => {
        setActive("emoji")
    })

    const sticker = useCallback(() => {
        setActive("sticker")
    })

    const gif = useCallback(() => {
        setActive("gif")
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
    useMemberHeader,
    useEmojiHeader,
    useStickerHeader,
    useGifHeader,
    ActiveHeaderProvider,
}

export default {
    useActiveHeader,
    useMemberHeader,
    useEmojiHeader,
    useStickerHeader,
    useGifHeader,
    ActiveHeaderProvider,
}
