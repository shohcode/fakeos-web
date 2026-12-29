const API_URL = process.env.NEXT_PUBLIC_API_URL

export default API_URL


function getToken() {
    const token = localStorage.getItem('token')
    return token
}

export async function register(username: string, email: string, password: string) {
    const response = await fetch(`${API_URL}/api/v1/auth/register`, {
        method: "POST",
        body: JSON.stringify({ username, email, password }),
        headers: {
            "Content-type": "application/json",
        }
    })

    if (!response.ok) {
        throw new Error('disconnect backend')
    }
    return await response.json()
}


export async function login(email: string, password: string) {
    const response = await fetch(`${API_URL}/api/v1/auth/login`, {
        method: "POST",
        body: JSON.stringify({ email, password }),
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${getToken()}`
        }
    })


    if (!response.ok) {
        throw new Error('disconnect backend')
    }

    return response.json()

}