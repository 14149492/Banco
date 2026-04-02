import { useState } from 'react'
import {
    LineChart, Line, BarChart, Bar, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import './Reportes.css'

const MIS_DATA = [
    { mes: 'Oct', ingresos: 420000, egresos: 280000, utilidad: 140000 },
    { mes: 'Nov', ingresos: 510000, egresos: 320000, utilidad: 190000 },
    { mes: 'Dic', ingresos: 680000, egresos: 410000, utilidad: 270000 },
    { mes: 'Ene', ingresos: 590000, egresos: 360000, utilidad: 230000 },
    { mes: 'Feb', ingresos: 720000, egresos: 450000, utilidad: 270000 },
    { mes: 'Mar', ingresos: 840000, egresos: 510000, utilidad: 330000 },
]

const PROD_DATA = [
    { producto: 'Cuentas', aperturadas: 120, cerradas: 15 },
    { producto: 'Créditos', aperturadas: 85, cerradas: 22 },
    { producto: 'Tarjetas', aperturadas: 200, cerradas: 30 },
    { producto: 'Depósitos', aperturadas: 310, cerradas: 40 },
]

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null
    return (
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 14px', fontSize: 12 }}>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 4 }}>{label}</p>
            {payload.map(p => (
                <p key={p.name} style={{ color: p.color, fontWeight: 600 }}>
                    {p.name}: {Number(p.value).toLocaleString('es-PE', { style: 'currency', currency: 'PEN' })}
                </p>
            ))}
        </div>
    )
}

const KPI_CARDS = [
    { label: 'ROE', value: '18.4%', trend: '+1.2%', color: 'blue', icon: '📈' },
    { label: 'ROA', value: '2.1%', trend: '+0.3%', color: 'green', icon: '🏦' },
    { label: 'NIM', value: '4.8%', trend: '-0.1%', color: 'gold', icon: '💹' },
    { label: 'NPL', value: '3.2%', trend: '+0.4%', color: 'red', icon: '⚠️' },
]

export default function Reportes() {
    const [reportType, setReportType] = useState('mis')
    const [period, setPeriod] = useState('6m')
    const [generating, setGenerating] = useState(false)
    const [generated, setGenerated] = useState(false)

    const handleGenerar = () => {
        setGenerating(true)
        setTimeout(() => { setGenerating(false); setGenerated(true) }, 1800)
    }

    return (
        <div className="animate-in" id="reportes-page">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Reportes MIS</h1>
                    <p className="page-subtitle">Módulo de información gerencial BCP</p>
                </div>
                <div className="flex" style={{ gap: 8 }}>
                    <button className="btn btn-ghost" id="exportar-reporte-btn">⬇️ Exportar CSV</button>
                    <button className="btn btn-primary" id="generar-reporte-btn" onClick={handleGenerar} disabled={generating}>
                        {generating ? '⏳ Generando...' : '📄 Generar Reporte'}
                    </button>
                </div>
            </div>

            {generated && (
                <div className="tx-success animate-in" style={{ marginBottom: 20 }}>
                    ✅ Reporte MIS generado exitosamente · Periodo: {period}
                </div>
            )}

            {/* KPI Cards */}
            <div className="rep-kpi-grid">
                {KPI_CARDS.map((k, i) => (
                    <div key={i} className={`stat-card ${k.color} animate-in`} style={{ animationDelay: `${i * 0.06}s` }}>
                        <div className={`stat-icon ${k.color}`}>{k.icon}</div>
                        <div className="stat-value" style={{ fontSize: 24 }}>{k.value}</div>
                        <div className="stat-label">{k.label}</div>
                        <div className="stat-trend" style={{ color: k.color === 'red' ? 'var(--danger)' : 'var(--success)' }}>{k.trend}</div>
                    </div>
                ))}
            </div>

            {/* Controls */}
            <div className="card rep-controls">
                <div className="flex items-center" style={{ gap: 16, flexWrap: 'wrap' }}>
                    <div className="form-group" style={{ minWidth: 180 }}>
                        <label className="form-label">Tipo de Reporte</label>
                        <select className="form-input" value={reportType} id="report-type-select"
                            onChange={e => setReportType(e.target.value)}>
                            <option value="mis">MIS Financiero</option>
                            <option value="productos">Productos</option>
                            <option value="morosidad">Morosidad</option>
                        </select>
                    </div>
                    <div className="form-group" style={{ minWidth: 160 }}>
                        <label className="form-label">Periodo</label>
                        <select className="form-input" value={period} id="report-period-select"
                            onChange={e => setPeriod(e.target.value)}>
                            <option value="1m">Último mes</option>
                            <option value="3m">Últimos 3 meses</option>
                            <option value="6m">Últimos 6 meses</option>
                            <option value="1a">Último año</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Charts */}
            <div className="rep-charts">
                <div className="card">
                    <p className="section-title">Ingresos vs Egresos vs Utilidad</p>
                    <ResponsiveContainer width="100%" height={240}>
                        <LineChart data={MIS_DATA}>
                            <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
                            <XAxis dataKey="mes" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `S/${(v / 1000).toFixed(0)}k`} />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend wrapperStyle={{ fontSize: 11, color: 'var(--text-secondary)' }} />
                            <Line type="monotone" dataKey="ingresos" name="Ingresos" stroke="#0047b3" strokeWidth={2} dot={{ r: 3 }} />
                            <Line type="monotone" dataKey="egresos" name="Egresos" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} />
                            <Line type="monotone" dataKey="utilidad" name="Utilidad" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="card">
                    <p className="section-title">Apertura de Productos</p>
                    <ResponsiveContainer width="100%" height={240}>
                        <BarChart data={PROD_DATA} barSize={22}>
                            <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
                            <XAxis dataKey="producto" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
                            <Legend wrapperStyle={{ fontSize: 11, color: 'var(--text-secondary)' }} />
                            <Bar dataKey="aperturadas" name="Aperturadas" fill="#0047b3" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="cerradas" name="Cerradas" fill="#F5A623" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    )
}
