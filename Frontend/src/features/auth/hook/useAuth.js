
import { useDispatch } from 'react-redux'
import { Register, Login, getMe, Logout } from '../service/auth.api.js'
import { setUser, setLoading, setError } from '../auth.slice.js'


export function useAuth() {
    const dispatch = useDispatch()

    async function handleRegister({ email, username, password }) {
        try {
            dispatch(setLoading(true))
            const data = await Register({ email, username, password })
            dispatch(setUser(data.user))
        } catch (error) {
            // dispatch(setError(error.respone?.data?.message || 'Registation Failed'))
            throw error
        } finally {
            dispatch(setLoading(false))
        }
    }

    async function handleLogin({ email, password }) {
        try {
            dispatch(setLoading(true))
            const data = await Login({ email, password })
            dispatch(setUser(data.user))
        } catch (error) {
            // dispatch(setError(error.response?.data?.message || 'Login Failed'))
            throw error
        } finally {
            dispatch(setLoading(false))
        }
    }

    async function handlegetMe() {
        try {
            dispatch(setLoading(true))
            const data = await getMe()
            dispatch(setUser(data.user))
        } catch (error) {
            dispatch(setError(error.response?.data?.message || 'getMe Failed'))
        } finally {
            dispatch(setLoading(false))
        }
    }

    async function handleLogout() {
        try {
            dispatch(setLoading(true))
            const data = await Logout()
            dispatch(setUser(data.user))
        } catch (error) {
            dispatch(setError(error.response?.data?.message || 'Logout Failed'))
        } finally {
            dispatch(setLoading(false))
        }
    }


    return {
        handleRegister, handleLogin, handlegetMe, handleLogout
    }
}