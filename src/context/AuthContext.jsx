import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem('loggedInUser'))
        if (stored) {
            setUser(stored)
        }
    }, [])

    const register = ({ name, email, password }) => {
        const users = JSON.parse(localStorage.getItem('users')) || []

        const alreadyExists = users.find((u) => u.email === email)
        if (alreadyExists) {
            return { success: false, message: 'An account with this email already exists.' }
        }

        users.push({ name, email, password })
        localStorage.setItem('users', JSON.stringify(users))

        return { success: true }
    }

    const login = (email, password) => {
        const users = JSON.parse(localStorage.getItem('users')) || []

        const match = users.find((u) => u.email === email && u.password === password)
        if (!match) {
            return { success: false, message: 'Invalid email or password.' }
        }

        localStorage.setItem('loggedInUser', JSON.stringify(match))
        setUser(match)
        return { success: true }
    }

    const logout = () => {
        localStorage.removeItem('loggedInUser')
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, register, login, logout }}>{children}</AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}
