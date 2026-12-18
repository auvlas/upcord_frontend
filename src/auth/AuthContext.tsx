import {
    useState,
    useContext,
    useCallback,
    createContext,
} from "react"


const AuthContext = createContext(null)

function useAuthContext() {
    return useContext(AuthContext).auth
}

function useAuthSignInContext() {
    return useContext(AuthContext).signin
}

function useAuthSignUpContext() {
    return useContext(AuthContext).signup
}

function AuthProvider({ children }) {
    const [auth, setAuth] = useState("signin-auth")

    const signin = useCallback(() => {
        setAuth("signin-auth")
    }, [])

    const signup = useCallback(() => {
        setAuth("signup-auth")
    }, [])

    return (
        <AuthContext.Provider value={{ auth, signin, signup }}>
            {children}
        </AuthContext.Provider>
    )
}

export {
    useAuthContext,
    useAuthSignInContext,
    useAuthSignUpContext,
    AuthProvider,
}

export default {
    useAuthContext,
    useAuthSignInContext,
    useAuthSignUpContext,
    AuthProvider,
}
