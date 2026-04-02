import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import MainLayout from '../layouts/MainLayout'
import Login from '../pages/Login/Login'
import Dashboard from '../pages/Dashboard/Dashboard'
import Cuentas from '../pages/Cuentas/Cuentas'
import Transacciones from '../pages/Transacciones/Transacciones'
import Tarjetas from '../pages/Tarjetas/Tarjetas'
import Creditos from '../pages/Creditos/Creditos'
import Reportes from '../pages/Reportes/Reportes'
import Admin from '../pages/Admin/Admin'

function ProtectedRoute({ children }) {
    const { user } = useAuth()
    return user ? children : <Navigate to="/login" replace />
}

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <MainLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route index element={<Navigate to="/dashboard" replace />} />
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="cuentas" element={<Cuentas />} />
                    <Route path="transacciones" element={<Transacciones />} />
                    <Route path="tarjetas" element={<Tarjetas />} />
                    <Route path="creditos" element={<Creditos />} />
                    <Route path="reportes" element={<Reportes />} />
                    <Route path="admin" element={<Admin />} />
                </Route>
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
        </BrowserRouter>
    )
}
