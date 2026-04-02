import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import './Topbar.css'

export default function Topbar({ onToggle, collapsed }) {
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    return (
        <header className="topbar">
            <div className="topbar-left">
                <button
                    className="topbar-toggle"
                    onClick={onToggle}
                    aria-label="Toggle sidebar"
                    id="sidebar-toggle-btn"
                >
                    {collapsed ? '→' : '←'}
                </button>
                <div className="topbar-breadcrumb" id="topbar-breadcrumb">
                    BCP <span>/ Sistema de Información</span>
                </div>
            </div>

            <div className="topbar-right">
                <div className="topbar-badge" id="topbar-user-badge">
                    <div className="topbar-avatar">{user?.name?.[0] ?? 'U'}</div>
                    <div className="topbar-user-info">
                        <span className="topbar-username">{user?.name}</span>
                        <span className="topbar-role">{user?.role}</span>
                    </div>
                </div>
                <button className="btn btn-ghost topbar-logout" onClick={handleLogout} id="logout-btn">
                    🚪 Salir
                </button>
            </div>
        </header>
    )
}
