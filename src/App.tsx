import {
    useRoutes
} from "react-router"

import {
    useTouchScreen,
} from "#src/hooks"

import Cookies from "js-cookie"

import Messenger from "#src/Messenger/Messenger"

import Authorization from "#auth/Authorization"

import SignIn from "#signin/SignIn"

import SignUp from "#signup/SignUp"

import type SignForm from "#auth/types"


function App() {
    return useRoutes([
        { path: '/', element: <SignIn /> },
        { path: '/signin', element: <SignIn /> },
        { path: '/signup', element: <SignUp /> },
        { path: '/messenger', element: <SignUp /> },
        { path: '*', element: <SignIn /> }
    ])
}

export default App
