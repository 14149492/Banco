import { useState } from 'react'
import './Cuentas.css'

const CUENTAS = [
    { id: 'CTA-001', titular: 'Ana García', tipo: 'Ahorros', numero: '••• 4821', saldo: 'S/ 12,450.00', estado: 'Activa', apertura: '12/03/2022' },
    { id: 'CTA-002', titular: 'Luis Vargas', tipo: 'Corriente', numero: '••• 3302', saldo: 'S/ 45,200.00', estado: 'Activa', apertura: '05/07/2021' },
    { id: 'CTA-003', titular: 'Rosa Mamani', tipo: 'Ahorros', numero: '••• 9910', saldo: 'S/ 3,800.00', estado: 'Inactiva', apertura: '22/11/2020' },
    { id: 'CTA-004', titular: 'Pedro Quispe', tipo: 'Plazo Fijo', numero: '••• 7542', saldo: 'S/ 80,000.00', estado: 'Activa', apertura: '01/01/2023' },
    { id: 'CTA-005', titular: 'María Torres', tipo: 'Ahorros', numero: '••• 6187', saldo: 'S/ 7,100.00', estado: 'Bloqueada', apertura: '15/06/2019' },
]

const HISTORIAL = [
    { fecha: '01/04/2026', desc: 'Depósito en ventanilla', monto: '+S/ 2,000.00', tipo: '+' },
    { fecha: '31/03/2026', desc: 'Pago Luz del Sur', monto: '-S/ 185.50', tipo: '-' },
    { fecha: '30/03/2026', desc: 'Transferencia recibida', monto: '+S/ 500.00', tipo: '+' },
    { fecha: '29/03/2026', desc: 'Compra en línea', monto: '-S/ 320.00', tipo: '-' },
    { fecha: '28/03/2026', desc: 'Retiro cajero automático', monto: '-S/ 200.00', tipo: '-' },
]

const ESTADO_BADGE = { 'Activa': 'badge-success', 'Inactiva': 'badge-warning', 'Bloqueada': 'badge-danger' }

export default function Cuentas() {
    const [tab, setTab] = useState('lista')
    const [showAbrirModal, setShowAbrirModal] = useState(false)
    const [selected, setSelected] = useState(null)
    const [saldoVisible, setSaldoVisible] = useState({})
    const [form, setForm] = useState({ titular: '', tipo: 'Ahorros', moneda: 'PEN' })

    const toggleSaldo = id => setSaldoVisible(s => ({ ...s, [id]: !s[id] }))

    return (
        <div className="animate-in" id="cuentas-page">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Cuentas</h1>
                    <p className="page-subtitle">Gestión de cuentas bancarias BCP</p>
                </div>
                <button className="btn btn-primary" id="abrir-cuenta-btn" onClick={() => setShowAbrirModal(true)}>
                    + Abrir Cuenta
                </button>
            </div>

            {/* Tabs */}
            <div className="ctas-tabs">
                {[['lista', '📋 Listado'], ['historial', '📜 Historial']].map(([k, l]) => (
                    <button key={k} className={`ctas-tab ${tab === k ? 'active' : ''}`} onClick={() => setTab(k)}>{l}</button>
                ))}
            </div>

            {tab === 'lista' && (
                <>
                    {/* Summary cards */}
                    <div className="ctas-summary">
                        {[
                            { label: 'Total Cuentas', value: '5', color: 'blue', icon: '🏦' },
                            { label: 'Activas', value: '3', color: 'green', icon: '✅' },
                            { label: 'Bloqueadas', value: '1', color: 'red', icon: '🔒' },
                            { label: 'Saldo Total', value: 'S/ 148,550', color: 'gold', icon: '💰' },
                        ].map((s, i) => (
                            <div key={i} className={`stat-card ${s.color}`}>
                                <div className={`stat-icon ${s.color}`}>{s.icon}</div>
                                <div className="stat-value" style={{ fontSize: 20 }}>{s.value}</div>
                                <div className="stat-label">{s.label}</div>
                            </div>
                        ))}
                    </div>

                    <div className="table-wrapper">
                        <table id="cuentas-table">
                            <thead><tr>
                                <th>ID</th><th>Titular</th><th>Tipo</th><th>Número</th>
                                <th>Saldo</th><th>Estado</th><th>Apertura</th><th>Acciones</th>
                            </tr></thead>
                            <tbody>
                                {CUENTAS.map(c => (
                                    <tr key={c.id}>
                                        <td><code style={{ fontSize: 11, color: 'var(--bcp-gold)' }}>{c.id}</code></td>
                                        <td style={{ fontWeight: 600 }}>{c.titular}</td>
                                        <td><span className="chip">{c.tipo}</span></td>
                                        <td style={{ fontFamily: 'monospace' }}>{c.numero}</td>
                                        <td style={{ fontWeight: 700 }}>
                                            {saldoVisible[c.id] ? c.saldo : '••••••'}
                                            <button className="toggle-saldo" onClick={() => toggleSaldo(c.id)}>
                                                {saldoVisible[c.id] ? '🙈' : '👁️'}
                                            </button>
                                        </td>
                                        <td><span className={`badge ${ESTADO_BADGE[c.estado]}`}>{c.estado}</span></td>
                                        <td style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{c.apertura}</td>
                                        <td>
                                            <button
                                                className="btn btn-ghost"
                                                style={{ padding: '5px 10px', fontSize: 11 }}
                                                onClick={() => { setSelected(c); setTab('historial') }}
                                            >Ver historial</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}

            {tab === 'historial' && (
                <div className="card animate-in">
                    <div className="flex justify-between items-center" style={{ marginBottom: 16 }}>
                        <p className="section-title" style={{ margin: 0 }}>
                            {selected ? `Historial — ${selected.numero}` : 'Historial de Cuenta'}
                        </p>
                        {selected && <span className="badge badge-blue">{selected.tipo}</span>}
                    </div>
                    {selected && (
                        <div className="ctas-balance-banner">
                            <span>Saldo disponible</span>
                            <strong>{selected.saldo}</strong>
                            <span className={`badge ${ESTADO_BADGE[selected.estado]}`}>{selected.estado}</span>
                        </div>
                    )}
                    <div className="table-wrapper" style={{ marginTop: 16 }}>
                        <table id="historial-table">
                            <thead><tr><th>Fecha</th><th>Descripción</th><th>Monto</th></tr></thead>
                            <tbody>
                                {HISTORIAL.map((h, i) => (
                                    <tr key={i}>
                                        <td style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{h.fecha}</td>
                                        <td>{h.desc}</td>
                                        <td style={{ fontWeight: 700, color: h.tipo === '+' ? 'var(--success)' : 'var(--danger)' }}>{h.monto}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Modal Abrir Cuenta */}
            {showAbrirModal && (
                <div className="modal-overlay" onClick={() => setShowAbrirModal(false)}>
                    <div className="modal-box animate-in" onClick={e => e.stopPropagation()}>
                        <h2 className="modal-title">Abrir Nueva Cuenta</h2>
                        <div className="flex-col" style={{ gap: 14 }}>
                            <div className="form-group">
                                <label className="form-label">Nombre del titular</label>
                                <input className="form-input" placeholder="Nombre completo" value={form.titular}
                                    onChange={e => setForm(f => ({ ...f, titular: e.target.value }))} id="nuevo-titular" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Tipo de cuenta</label>
                                <select className="form-input" value={form.tipo}
                                    onChange={e => setForm(f => ({ ...f, tipo: e.target.value }))} id="tipo-cuenta">
                                    <option>Ahorros</option>
                                    <option>Corriente</option>
                                    <option>Plazo Fijo</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Moneda</label>
                                <select className="form-input" value={form.moneda}
                                    onChange={e => setForm(f => ({ ...f, moneda: e.target.value }))} id="moneda-cuenta">
                                    <option value="PEN">Soles (PEN)</option>
                                    <option value="USD">Dólares (USD)</option>
                                </select>
                            </div>
                            <div className="flex" style={{ gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
                                <button className="btn btn-ghost" onClick={() => setShowAbrirModal(false)}>Cancelar</button>
                                <button className="btn btn-primary" id="confirmar-abrir-btn" onClick={() => setShowAbrirModal(false)}>Abrir Cuenta</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
