import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)

    const login = (credentials) => {
        const mockUsers = {
            'cliente@bcp.com': { name: 'Ana García', role: 'Cliente', email: 'cliente@bcp.com' },
            'cajero@bcp.com': { name: 'Luis Ramos', role: 'Cajero', email: 'cajero@bcp.com' },
            'asesor@bcp.com': { name: 'María Torres', role: 'Asesor', email: 'asesor@bcp.com' },
            'gerente@bcp.com': { name: 'Carlos Díaz', role: 'Gerente', email: 'gerente@bcp.com' },
            'admin@bcp.com': { name: 'Admin Sistema', role: 'Admin TI', email: 'admin@bcp.com' },
        }
        const found = mockUsers[credentials.email]
        if (found && credentials.password === '123456') {
            setUser(found)
            return true
        }
        return false
    }

    const logout = () => setUser(null)

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)
