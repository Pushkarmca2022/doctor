import api from "@/lib/api"

export interface LoginResponse {
    code: string
    message: string
    data: {
        accessToken: string
        refreshToken: string
        user: any
    }
}

export const authService = {
    async login(username: string, password: string): Promise<LoginResponse> {
        const response = await api.post<LoginResponse>("/auth/login", {
            username,
            password,
        })
        return response.data
    },
}
