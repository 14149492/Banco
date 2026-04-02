import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Sidebar.css'

const NAV_ITEMS = [
    { to: '/dashboard', icon: '📊', label: 'Dashboard' },
    { to: '/cuentas', icon: '🏦', label: 'Cuentas' },
    { to: '/transacciones', icon: '💸', label: 'Transacciones' },
    { to: '/tarjetas', icon: '💳', label: 'Tarjetas' },
    { to: '/creditos', icon: '📋', label: 'Créditos' },
    { to: '/reportes', icon: '📈', label: 'Reportes MIS' },
    { to: '/admin', icon: '⚙️', label: 'Admin' },
]

export default function Sidebar({ collapsed }) {
    const { user } = useAuth()

    return (
        <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
            {/* Logo */}
            <div className="sidebar-logo">
                <div className="logo-mark">BCP</div>
                {!collapsed && <span className="logo-text">Sistema</span>}
            </div>

            {/* User */}
            {!collapsed && (
                <div className="sidebar-user animate-in">
                    <div className="user-avatar">{user?.name?.[0] ?? 'U'}</div>
                    <div className="user-info">
                        <div className="user-name">{user?.name}</div>
                        <div className="user-role">{user?.role}</div>
                    </div>
                </div>
            )}

            {/* Nav */}
            <nav className="sidebar-nav">
                {NAV_ITEMS.map(item => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                            `nav-item ${isActive ? 'active' : ''}`
                        }
                        title={collapsed ? item.label : ''}
                    >
                        <span className="nav-icon">{item.icon}</span>
                        {!collapsed && <span className="nav-label">{item.label}</span>}
                    </NavLink>
                ))}
            </nav>

            {/* Footer */}
            {!collapsed && (
                <div className="sidebar-footer">
                    <span>BCP © 2026</span>
                </div>
            )}
        </aside>
    )
}
