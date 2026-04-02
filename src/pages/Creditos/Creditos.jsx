import { useState } from 'react'
import './Creditos.css'

const CREDITOS = [
    { id: 'CRD-001', cliente: 'Luis Vargas', tipo: 'Personal', monto: 'S/ 15,000', plazo: '24 meses', cuota: 'S/ 720/mes', estado: 'Aprobado', fecha: '01/02/2026' },
    { id: 'CRD-002', cliente: 'Rosa Mamani', tipo: 'Hipotecario', monto: 'S/ 200,000', plazo: '240 meses', cuota: 'S/ 1,200/mes', estado: 'Aprobado', fecha: '15/01/2026' },
    { id: 'CRD-003', cliente: 'Pedro Quispe', tipo: 'Vehicular', monto: 'S/ 45,000', plazo: '60 meses', cuota: 'S/ 900/mes', estado: 'Evaluando', fecha: '28/03/2026' },
    { id: 'CRD-004', cliente: 'Carmen López', tipo: 'PyME', monto: 'S/ 80,000', plazo: '36 meses', cuota: 'S/ 2,600/mes', estado: 'Rechazado', fecha: '20/03/2026' },
    { id: 'CRD-005', cliente: 'Jorge Salinas', tipo: 'Personal', monto: 'S/ 8,000', plazo: '12 meses', cuota: 'S/ 720/mes', estado: 'Pendiente', fecha: '01/04/2026' },
]

const ESTADO_BADGE = {
    'Aprobado': 'badge-success',
    'Evaluando': 'badge-warning',
    'Rechazado': 'badge-danger',
    'Pendiente': 'badge-info',
}

const TIPOS = ['Personal', 'Hipotecario', 'Vehicular', 'PyME', 'Consumo']

export default function Creditos() {
    const [tab, setTab] = useState('lista')
    const [form, setForm] = useState({ cliente: '', tipo: 'Personal', monto: '', plazo: '12', tasa: '', proposito: '' })
    const [success, setSuccess] = useState(false)
    const [evalId, setEvalId] = useState(null)

    const handleSolicitar = e => {
        e.preventDefault()
        setSuccess(true)
        setTimeout(() => setSuccess(false), 3000)
        setForm(f => ({ ...f, cliente: '', monto: '', proposito: '' }))
    }

    return (
        <div className="animate-in" id="creditos-page">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Créditos</h1>
                    <p className="page-subtitle">Solicitudes y evaluación de créditos BCP</p>
                </div>
            </div>

            {/* Summary */}
            <div className="crd-summary">
                {[
                    { icon: '📋', label: 'Total Créditos', value: '5', color: 'blue' },
                    { icon: '✅', label: 'Aprobados', value: '2', color: 'green' },
                    { icon: '⏳', label: 'En Evaluación', value: '2', color: 'gold' },
                    { icon: '💰', label: 'Cartera Total', value: 'S/ 348,000', color: 'blue' },
                ].map((s, i) => (
                    <div key={i} className={`stat-card ${s.color}`}>
                        <div className={`stat-icon ${s.color}`}>{s.icon}</div>
                        <div className="stat-value" style={{ fontSize: 20 }}>{s.value}</div>
                        <div className="stat-label">{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Tabs */}
            <div className="ctas-tabs">
                {[['lista', '📋 Créditos'], ['solicitar', '➕ Solicitar'], ['evaluar', '🔍 Evaluar']].map(([k, l]) => (
                    <button key={k} className={`ctas-tab ${tab === k ? 'active' : ''}`} onClick={() => { setTab(k); setSuccess(false) }}>{l}</button>
                ))}
            </div>

            {tab === 'lista' && (
                <div className="table-wrapper">
                    <table id="creditos-table">
                        <thead><tr>
                            <th>ID</th><th>Cliente</th><th>Tipo</th><th>Monto</th><th>Plazo</th><th>Cuota</th><th>Estado</th><th>Acciones</th>
                        </tr></thead>
                        <tbody>
                            {CREDITOS.map(c => (
                                <tr key={c.id}>
                                    <td><code style={{ fontSize: 11, color: 'var(--bcp-gold)' }}>{c.id}</code></td>
                                    <td style={{ fontWeight: 600 }}>{c.cliente}</td>
                                    <td><span className="chip">{c.tipo}</span></td>
                                    <td style={{ fontWeight: 700 }}>{c.monto}</td>
                                    <td style={{ color: 'var(--text-secondary)' }}>{c.plazo}</td>
                                    <td style={{ color: 'var(--text-secondary)' }}>{c.cuota}</td>
                                    <td><span className={`badge ${ESTADO_BADGE[c.estado]}`}>{c.estado}</span></td>
                                    <td>
                                        {c.estado === 'Evaluando' || c.estado === 'Pendiente' ? (
                                            <button className="btn btn-ghost" style={{ padding: '5px 10px', fontSize: 11 }}
                                                onClick={() => { setEvalId(c.id); setTab('evaluar') }}
                                                id={`evaluar-${c.id}-btn`}>Evaluar</button>
                                        ) : (
                                            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>—</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {tab === 'solicitar' && (
                <div className="card animate-in" style={{ maxWidth: 600 }}>
                    <p className="section-title">Nueva Solicitud de Crédito</p>
                    {success && <div className="tx-success animate-in" style={{ marginBottom: 16 }}>✅ Solicitud registrada exitosamente</div>}
                    <form onSubmit={handleSolicitar} className="flex-col" style={{ gap: 16 }}>
                        <div className="form-group">
                            <label className="form-label">Nombre del cliente</label>
                            <input className="form-input" placeholder="Nombre completo" required id="crd-cliente"
                                value={form.cliente} onChange={e => setForm(f => ({ ...f, cliente: e.target.value }))} />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                            <div className="form-group">
                                <label className="form-label">Tipo de crédito</label>
                                <select className="form-input" value={form.tipo} id="crd-tipo"
                                    onChange={e => setForm(f => ({ ...f, tipo: e.target.value }))}>
                                    {TIPOS.map(t => <option key={t}>{t}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Plazo (meses)</label>
                                <select className="form-input" value={form.plazo} id="crd-plazo"
                                    onChange={e => setForm(f => ({ ...f, plazo: e.target.value }))}>
                                    {['6', '12', '24', '36', '48', '60', '120', '240'].map(p => <option key={p}>{p}</option>)}
                                </select>
                            </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                            <div className="form-group">
                                <label className="form-label">Monto solicitado (S/)</label>
                                <input className="form-input" type="number" placeholder="0.00" required id="crd-monto"
                                    value={form.monto} onChange={e => setForm(f => ({ ...f, monto: e.target.value }))} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Tasa de interés TEA (%)</label>
                                <input className="form-input" type="number" placeholder="15.00" id="crd-tasa"
                                    value={form.tasa} onChange={e => setForm(f => ({ ...f, tasa: e.target.value }))} />
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Propósito del crédito</label>
                            <input className="form-input" placeholder="Descripción del destino" id="crd-proposito"
                                value={form.proposito} onChange={e => setForm(f => ({ ...f, proposito: e.target.value }))} />
                        </div>
                        <div className="flex" style={{ justifyContent: 'flex-end' }}>
                            <button type="submit" className="btn btn-primary" id="enviar-solicitud-btn">Enviar Solicitud</button>
                        </div>
                    </form>
                </div>
            )}

            {tab === 'evaluar' && (
                <div className="card animate-in" style={{ maxWidth: 580 }}>
                    <p className="section-title">Evaluar Crédito {evalId ?? ''}</p>
                    <div className="crd-eval-grid">
                        {[
                            { label: 'Score crediticio', value: '720 / 850', icon: '📊', color: 'green' },
                            { label: 'Ingresos mensuales', value: 'S/ 4,200', icon: '💵', color: 'blue' },
                            { label: 'Deuda actual', value: 'S/ 1,800', icon: '📉', color: 'gold' },
                            { label: 'Ratio deuda/ingreso', value: '42.8%', icon: '⚖️', color: 'red' },
                        ].map((item, i) => (
                            <div key={i} className={`crd-eval-item stat-card ${item.color}`}>
                                <div className={`stat-icon ${item.color}`}>{item.icon}</div>
                                <div className="stat-value" style={{ fontSize: 18 }}>{item.value}</div>
                                <div className="stat-label">{item.label}</div>
                            </div>
                        ))}
                    </div>
                    <div className="divider" />
                    <div className="form-group" style={{ marginBottom: 16 }}>
                        <label className="form-label">Observaciones del evaluador</label>
                        <textarea className="form-input" rows={3} placeholder="Comentarios sobre la evaluación..." style={{ resize: 'vertical' }} id="eval-obs" />
                    </div>
                    <div className="flex" style={{ gap: 10, justifyContent: 'flex-end' }}>
                        <button className="btn btn-danger" style={{ fontSize: 13 }} id="rechazar-credito-btn"
                            onClick={() => { setTab('lista'); setEvalId(null) }}>✗ Rechazar</button>
                        <button className="btn btn-primary" style={{ fontSize: 13 }} id="aprobar-credito-btn"
                            onClick={() => { setTab('lista'); setEvalId(null) }}>✓ Aprobar</button>
                    </div>
                </div>
            )}
        </div>
    )
}
