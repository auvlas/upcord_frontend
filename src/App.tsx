import {
    useState,
    useEffect
} from "react"

import {
    useTouchScreen
} from "#src/hooks"

import Cookies from "js-cookie"

import Messenger from "#src/Messenger/Messenger"

import Authorization from "#auth/Authorization"

import SignIn from "#signin/SignIn"

import SignUp from "#signup/SignUp"

import type SignForm from "#auth/types"


function App() {
    const isTouch: boolean = useTouchScreen()
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)

    useEffect(() => {
        const token: string = Cookies.get("jwt_token")

        if (token) {
            setIsAuthenticated(true)
        } else {
            setIsAuthenticated(false)
        }
    }, [isAuthenticated])

    if (!isAuthenticated) {
        let sign: SignForm = SignIn

        switch (location.pathname) {
            case "/signin":
            case "/login":
                sign = SignIn
                break;
            case "/signup":
            case "/registration":
                sign = SignUp
                break;
            default:
                sign = SignIn
                break;
        }

        return (
            <>
                <Authorization isTouch = {isTouch} sign = {sign} ok = { () => { 
                    Cookies.set("jwt_token", "fhhcvbaskxd")
                    setIsAuthenticated(true) }}
                />
            </>
        )
    
    }

    return (
        <>
            <Messenger/>
        </>
    )
}

export default App
