import {
    useState,
    useContext,
    useCallback,
    createContext,
    ReactNode,
} from "react"


const ActiveOptionContext = createContext(null)

function useActiveOption() {
    return useContext(ActiveOptionContext).active
}

function useMemberOption() {
    return useContext(ActiveOptionContext).member
}

function useEmojiOption() {
    return useContext(ActiveOptionContext).emoji
}

function useStickerOption() {
    return useContext(ActiveOptionContext).sticker
}

function useGifOption() {
    return useContext(ActiveOptionContext).gif
}

function ActiveOptionProvider({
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
        <ActiveOptionContext.Provider
            value={{
                active,
                member,
                emoji,
                sticker,
                gif,
            }}>
            {children}
        </ActiveOptionContext.Provider>
    )
}

export {
    useActiveOption,
    useMemberOption,
    useEmojiOption,
    useStickerOption,
    useGifOption,
    ActiveOptionProvider,
}

export default {
    useActiveOption,
    useMemberOption,
    useEmojiOption,
    useStickerOption,
    useGifOption,
    ActiveOptionProvider,
}
