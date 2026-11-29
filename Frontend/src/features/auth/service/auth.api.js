
import axios from 'axios'

const api = axios.create({
    baseURL: 'http://localhost:3000/api/auth',
    withCredentials: true,
})

export async function Register({username,email, password}) {
    const response = await api.post('/register', { username, email, password })
    return response.data
}


export async function Login({email, password}) {
    const response = await api.post('/login', { email, password })
    return response.data
}


export async function getMe() {
    const response = await api.get('/getMe')
    return response.data
}


export async function Logout() {
    const response = await api.get('/logout')
    return response.data
}
