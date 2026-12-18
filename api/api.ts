import axios, {
    AxiosError,
    InternalAxiosRequestConfig
} from "axios"


interface CreateUser {
    "visible-name": string
    "user-name": string
    password: string
    "first-name"?: string
    "second-name"?: string
    "father-name"?: string
    email?: string
    phone?: string
}

interface RetryConfig extends InternalAxiosRequestConfig {
    _retry?: boolean
}

const api = axios.create({
    baseURL: "/api",
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
})

let isRefreshing = false
let failedQueue: Array<{
    resolve: () => void
    reject: (err: unknown) => void
}> = []

const processQueue = (error: unknown) => {
    failedQueue.forEach((prom) => {
        if (error) prom.reject(error)
        else prom.resolve()
    })
    failedQueue = []
}

api.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as RetryConfig | undefined

        if (
            !originalRequest ||
            error.response?.status !== 401 ||
            originalRequest._retry ||
            originalRequest.url?.includes("/auth/refresh")
        ) {
            return Promise.reject(error)
        }

        if (isRefreshing) {
            return new Promise<void>((resolve, reject) => {
                failedQueue.push({ resolve, reject })
            }).then(() => api(originalRequest))
        }

        originalRequest._retry = true
        isRefreshing = true

        try {
            await api.post("/auth/refresh")
            processQueue(null)

            return api(originalRequest)
        } catch (refreshError) {
            processQueue(refreshError)
            return Promise.reject(refreshError)
        } finally {
            isRefreshing = false
        }
    }
)

async function createUser(userData: CreateUser): Promise<void> {
    try {
        await api.post("/users", userData)
    } catch (error) {
        if (axios.isAxiosError<{ message?: string }>(error)) {
            const serverMessage = error.response?.data?.message || error.message
            throw new Error(`Error for creating users: ${serverMessage}`)
        }
        throw error
    }
}

async function logout(): Promise<void> {
    await api.post("/auth/logout")
}

export {
    CreateUser,
    createUser,
    logout,
}
