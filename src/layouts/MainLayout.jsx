import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar/Sidebar'
import Topbar from '../components/Topbar/Topbar'
import './MainLayout.css'

export default function MainLayout() {
    const [collapsed, setCollapsed] = useState(false)

    return (
        <div className={`layout ${collapsed ? 'collapsed' : ''}`}>
            <Sidebar collapsed={collapsed} />
            <div className="layout-main">
                <Topbar onToggle={() => setCollapsed(c => !c)} collapsed={collapsed} />
                <main className="layout-content">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
