import {
    useRoutes,
} from "react-router"

import Mess from "#mess"

import SignIn from "#signin"

import SignUp from "#signup"


function App() {
    return useRoutes([
        { path: '/', element: <SignIn /> },
        { path: '/login', element: <SignIn /> },
        { path: '/signin', element: <SignIn /> },
        { path: '/signup', element: <SignUp /> },
        { path: '/registr', element: <SignUp /> },
        { path: '/registration', element: <SignUp /> },
        { path: '/mess', element: <Mess /> },
        { path: '/messenger', element: <Mess /> },
        { path: '*', element: <SignIn /> }
    ])
}

export default App
