import { useState } from 'react'
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts'
import './Dashboard.css'

const areaData = [
    { mes: 'Oct', depositos: 4200, retiros: 2800 },
    { mes: 'Nov', depositos: 5100, retiros: 3200 },
    { mes: 'Dic', depositos: 6800, retiros: 4100 },
    { mes: 'Ene', depositos: 5900, retiros: 3600 },
    { mes: 'Feb', depositos: 7200, retiros: 4500 },
    { mes: 'Mar', depositos: 8400, retiros: 5100 },
]
const barData = [
    { semana: 'S1', transacciones: 320 },
    { semana: 'S2', transacciones: 450 },
    { semana: 'S3', transacciones: 390 },
    { semana: 'S4', transacciones: 510 },
]
const pieData = [
    { name: 'Depósitos', value: 42, color: '#0047b3' },
    { name: 'Transferencias', value: 28, color: '#F5A623' },
    { name: 'Pagos', value: 18, color: '#10b981' },
    { name: 'Créditos', value: 12, color: '#8b5cf6' },
]

const STATS = [
    { icon: '🏦', label: 'Cuentas Activas', value: '24,301', trend: '+5.2%', color: 'blue' },
    { icon: '💸', label: 'Transacciones Hoy', value: '1,842', trend: '+12.1%', color: 'gold' },
    { icon: '📋', label: 'Créditos Activos', value: '3,917', trend: '+2.8%', color: 'green' },
    { icon: '⚠️', label: 'Alertas Pendientes', value: '27', trend: '-4 hoy', color: 'red' },
]

const RECENT_TX = [
    { id: 'TX-0091', cliente: 'Ana García', tipo: 'Depósito', monto: 'S/ 2,500.00', estado: 'Completado', hora: '11:42' },
    { id: 'TX-0090', cliente: 'Luis Vargas', tipo: 'Transferencia', monto: 'S/ 800.00', estado: 'Completado', hora: '11:30' },
    { id: 'TX-0089', cliente: 'Rosa Mamani', tipo: 'Pago Servicio', monto: 'S/ 150.00', estado: 'Procesando', hora: '11:18' },
    { id: 'TX-0088', cliente: 'Pedro Quispe', tipo: 'Retiro', monto: 'S/ 500.00', estado: 'Completado', hora: '10:55' },
    { id: 'TX-0087', cliente: 'María Torres', tipo: 'Crédito', monto: 'S/ 15,000.00', estado: 'Pendiente', hora: '10:40' },
]

const STATUS_BADGE = {
    'Completado': 'badge-success',
    'Procesando': 'badge-warning',
    'Pendiente': 'badge-info',
    'Rechazado': 'badge-danger',
}

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null
    return (
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 14px', fontSize: 12 }}>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 4 }}>{label}</p>
            {payload.map(p => (
                <p key={p.name} style={{ color: p.color, fontWeight: 600 }}>
                    {p.name}: {typeof p.value === 'number' ? p.value.toLocaleString() : p.value}
                </p>
            ))}
        </div>
    )
}

export default function Dashboard() {
    const [period, setPeriod] = useState('6m')

    return (
        <div className="dash animate-in" id="dashboard-page">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Dashboard KPIs</h1>
                    <p className="page-subtitle">Resumen general del sistema BCP · Actualizado hace 2 min</p>
                </div>
                <div className="dash-period-btns">
                    {['1m', '3m', '6m', '1a'].map(p => (
                        <button
                            key={p}
                            className={`btn ${period === p ? 'btn-primary' : 'btn-ghost'}`}
                            style={{ padding: '7px 14px', fontSize: 12 }}
                            onClick={() => setPeriod(p)}
                        >{p}</button>
                    ))}
                </div>
            </div>

            {/* Stats */}
            <div className="dash-stats">
                {STATS.map((s, i) => (
                    <div key={i} className={`stat-card ${s.color} animate-in`} style={{ animationDelay: `${i * 0.07}s` }}>
                        <div className={`stat-icon ${s.color}`}>{s.icon}</div>
                        <div className="stat-value">{s.value}</div>
                        <div className="stat-label">{s.label}</div>
                        <div className="stat-trend">{s.trend}</div>
                    </div>
                ))}
            </div>

            {/* Charts row */}
            <div className="dash-charts">
                {/* Area chart */}
                <div className="card dash-chart-main">
                    <p className="section-title">Flujo de Transacciones</p>
                    <ResponsiveContainer width="100%" height={220}>
                        <AreaChart data={areaData}>
                            <defs>
                                <linearGradient id="gDep" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#0047b3" stopOpacity={0.35} />
                                    <stop offset="100%" stopColor="#0047b3" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="gRet" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#F5A623" stopOpacity={0.3} />
                                    <stop offset="100%" stopColor="#F5A623" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
                            <XAxis dataKey="mes" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <Tooltip content={<CustomTooltip />} />
                            <Area type="monotone" dataKey="depositos" name="Depósitos" stroke="#0047b3" fill="url(#gDep)" strokeWidth={2} dot={false} />
                            <Area type="monotone" dataKey="retiros" name="Retiros" stroke="#F5A623" fill="url(#gRet)" strokeWidth={2} dot={false} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Pie chart */}
                <div className="card dash-chart-pie">
                    <p className="section-title">Mix de Operaciones</p>
                    <ResponsiveContainer width="100%" height={220}>
                        <PieChart>
                            <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                                {pieData.map((e, i) => <Cell key={i} fill={e.color} />)}
                            </Pie>
                            <Tooltip formatter={(v) => `${v}%`} contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
                            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, color: 'var(--text-secondary)' }} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Bar + Table row */}
            <div className="dash-bottom">
                {/* Bar chart */}
                <div className="card">
                    <p className="section-title">Transacciones Semanales</p>
                    <ResponsiveContainer width="100%" height={180}>
                        <BarChart data={barData} barSize={28}>
                            <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
                            <XAxis dataKey="semana" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar dataKey="transacciones" name="Transacciones" fill="#0047b3" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Recent tx */}
                <div className="card">
                    <div className="flex justify-between items-center" style={{ marginBottom: 16 }}>
                        <p className="section-title" style={{ margin: 0 }}>Últimas Transacciones</p>
                        <span className="badge badge-blue">Hoy</span>
                    </div>
                    <div className="table-wrapper">
                        <table id="recent-tx-table">
                            <thead><tr>
                                <th>ID</th><th>Cliente</th><th>Tipo</th><th>Monto</th><th>Estado</th><th>Hora</th>
                            </tr></thead>
                            <tbody>
                                {RECENT_TX.map(tx => (
                                    <tr key={tx.id}>
                                        <td><code style={{ fontSize: 11, color: 'var(--bcp-gold)' }}>{tx.id}</code></td>
                                        <td>{tx.cliente}</td>
                                        <td style={{ color: 'var(--text-secondary)' }}>{tx.tipo}</td>
                                        <td style={{ fontWeight: 600 }}>{tx.monto}</td>
                                        <td><span className={`badge ${STATUS_BADGE[tx.estado]}`}>{tx.estado}</span></td>
                                        <td style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{tx.hora}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
