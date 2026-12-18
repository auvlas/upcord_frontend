import {
    useRoutes
} from "react-router"

import {
    useTouchScreen,
} from "#src/hooks"

import Cookies from "js-cookie"

import Messenger from "#src/Messenger/Messenger"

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
        { path: '/mess', element: <Messenger /> },
        { path: '/messenger', element: <Messenger /> },
        { path: '*', element: <SignIn /> }
    ])
}

export default App
