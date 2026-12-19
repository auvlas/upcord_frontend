import {
    create,
    isAxiosError,
} from "axios"

import type {
    AxiosError,
    AxiosInstance,
    AxiosResponse,
    InternalAxiosRequestConfig,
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

interface EntryUser {
    "user-name": string
    password: string
}

interface RetryConfig extends InternalAxiosRequestConfig {
    _retry?: boolean
}

interface QueueItem {
    resolve: () => void
    reject: (err: unknown) => void
}

interface Api extends AxiosInstance {

}

class Api {
    private isRefreshing = false
    private failedQueue: QueueItem[] = []
    private refreshPromise: Promise<void> | null = null

    constructor(
        domain: string = import.meta.env.VITE_API_URL ?? ""
    ) {
        const instance = create({
            baseURL: `${domain}/api`,
            withCredentials: true,
            headers: {
                "Content-Type": "application/json",
            },
        })

        Object.assign(this, instance)

        this.interceptors.response.use(
            this.handleResponse.bind(this),
            this.handleResponseError.bind(this),
        )
    }

    public async createUser(userData: CreateUser): Promise<void> {
        try {
            await this.post("/users", userData)
        } catch (error) {
            if (isAxiosError<{ message?: string }>(error)) {
                const serverMessage = error.response?.data?.message || error.message
                throw new Error(`Error for creating users: ${serverMessage}`)
            }
            throw error
        }
    }

    public async login(userData: EntryUser) {
        await this.post("/auth/login", userData)
    }

    public async logout(): Promise<void> {
        await this.post("/auth/logout")
    }

    private handleResponse<T = unknown>(
        response: AxiosResponse<T>,
    ): AxiosResponse<T> {
        return response
    }

    private isIgnoredUrl(url?: string): boolean {
        if (!url) return false

        return Api.IGNORED_AUTH_URLS.some(
            (ignored) => url.includes(ignored)
        )
    }

    private shouldRefresh(
        error: AxiosError,
        config?: RetryConfig,
    ): config is RetryConfig {
        return (
            Boolean(config) &&
            error.response?.status === 401 &&
            !config._retry &&
            !this.isIgnoredUrl(config.url)
        )
    }

    private refreshTokens(): Promise<void> {
        if (this.refreshPromise) {
            return this.refreshPromise
        }

        this.refreshPromise = this.executeRefresh()
        return this.refreshPromise
    }

    private async executeRefresh(): Promise<void> {
        try {
            await this.post("/auth/refresh")
        } finally {
            this.refreshPromise = null
        }
    }

    private async handleResponseError(error: AxiosError): Promise<AxiosResponse> {
        const originalRequest = error.config as RetryConfig | undefined

        if (!this.shouldRefresh(error, originalRequest)) {
            return Promise.reject(error)
        }

        originalRequest._retry = true
        await this.refreshTokens()

        return this.request(originalRequest)
    }

    private processQueue(error: unknown): void {
        this.failedQueue.forEach((prom) => {
            if (error) prom.reject(error)
            else prom.resolve()
        })

        this.failedQueue = []
    }
}

export {
    Api,
}

export type {
    EntryUser,
    CreateUser,
}

export default Api
