import { useState } from 'react'
import './Tarjetas.css'

const TARJETAS = [
    { id: 'TRJ-001', titular: 'Ana García', numero: '•••• •••• •••• 4821', tipo: 'Débito', red: 'Visa', estado: 'Activa', vence: '12/28', limite: null },
    { id: 'TRJ-002', titular: 'Luis Vargas', numero: '•••• •••• •••• 3302', tipo: 'Crédito', red: 'Mastercard', estado: 'Activa', vence: '06/27', limite: 'S/ 10,000' },
    { id: 'TRJ-003', titular: 'Pedro Quispe', numero: '•••• •••• •••• 9010', tipo: 'Crédito', red: 'Visa', estado: 'Bloqueada', vence: '03/26', limite: 'S/ 5,000' },
    { id: 'TRJ-004', titular: 'María Torres', numero: '•••• •••• •••• 6187', tipo: 'Débito', red: 'Visa', estado: 'Activa', vence: '09/29', limite: null },
]

const REDES = ['Visa', 'Mastercard', 'American Express']
const ESTADO_BADGE = { 'Activa': 'badge-success', 'Bloqueada': 'badge-danger', 'Cancelada': 'badge-warning' }
const RED_COLOR = { 'Visa': '#1a1f71', 'Mastercard': '#eb001b', 'American Express': '#2e77bc' }

export default function Tarjetas() {
    const [showEmitir, setShowEmitir] = useState(false)
    const [confirmBloquear, setConfirmBloquear] = useState(null)
    const [form, setForm] = useState({ titular: '', tipo: 'Débito', red: 'Visa', limite: '' })

    return (
        <div className="animate-in" id="tarjetas-page">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Tarjetas</h1>
                    <p className="page-subtitle">Gestión de tarjetas débito y crédito BCP</p>
                </div>
                <button className="btn btn-primary" id="emitir-tarjeta-btn" onClick={() => setShowEmitir(true)}>
                    + Emitir Tarjeta
                </button>
            </div>

            {/* Cards grid */}
            <div className="trj-grid">
                {TARJETAS.map(t => (
                    <div key={t.id} className={`trj-card ${t.estado === 'Bloqueada' ? 'blocked' : ''}`}>
                        <div className="trj-card-header">
                            <div className="trj-tipo-badge">{t.tipo}</div>
                            <div className="trj-red" style={{ color: RED_COLOR[t.red] ?? '#fff' }}>{t.red}</div>
                        </div>
                        <div className="trj-numero">{t.numero}</div>
                        <div className="trj-info">
                            <div>
                                <div className="trj-info-label">Titular</div>
                                <div className="trj-info-value">{t.titular}</div>
                            </div>
                            <div>
                                <div className="trj-info-label">Vence</div>
                                <div className="trj-info-value">{t.vence}</div>
                            </div>
                            {t.limite && (
                                <div>
                                    <div className="trj-info-label">Límite</div>
                                    <div className="trj-info-value">{t.limite}</div>
                                </div>
                            )}
                        </div>
                        <div className="trj-footer">
                            <span className={`badge ${ESTADO_BADGE[t.estado]}`}>{t.estado}</span>
                            {t.estado === 'Activa' && (
                                <button
                                    className="btn btn-danger"
                                    style={{ padding: '5px 12px', fontSize: 11 }}
                                    onClick={() => setConfirmBloquear(t)}
                                    id={`bloquear-${t.id}-btn`}
                                >
                                    🔒 Bloquear
                                </button>
                            )}
                            {t.estado === 'Bloqueada' && (
                                <button
                                    className="btn btn-ghost"
                                    style={{ padding: '5px 12px', fontSize: 11 }}
                                >
                                    🔓 Desbloquear
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Table */}
            <div className="card" style={{ marginTop: 24 }}>
                <p className="section-title">Resumen de Tarjetas</p>
                <div className="table-wrapper">
                    <table id="tarjetas-table">
                        <thead><tr><th>ID</th><th>Titular</th><th>Tipo</th><th>Red</th><th>Número</th><th>Estado</th><th>Vencimiento</th></tr></thead>
                        <tbody>
                            {TARJETAS.map(t => (
                                <tr key={t.id}>
                                    <td><code style={{ fontSize: 11, color: 'var(--bcp-gold)' }}>{t.id}</code></td>
                                    <td style={{ fontWeight: 600 }}>{t.titular}</td>
                                    <td><span className="chip">{t.tipo}</span></td>
                                    <td style={{ fontWeight: 500, color: RED_COLOR[t.red] ?? 'inherit' }}>{t.red}</td>
                                    <td style={{ fontFamily: 'monospace', fontSize: 12 }}>{t.numero}</td>
                                    <td><span className={`badge ${ESTADO_BADGE[t.estado]}`}>{t.estado}</span></td>
                                    <td style={{ color: 'var(--text-secondary)' }}>{t.vence}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal Emitir */}
            {showEmitir && (
                <div className="modal-overlay" onClick={() => setShowEmitir(false)}>
                    <div className="modal-box animate-in" onClick={e => e.stopPropagation()}>
                        <h2 className="modal-title">Emitir Nueva Tarjeta</h2>
                        <div className="flex-col" style={{ gap: 14 }}>
                            <div className="form-group">
                                <label className="form-label">Titular</label>
                                <input className="form-input" placeholder="Nombre completo" id="emitir-titular"
                                    value={form.titular} onChange={e => setForm(f => ({ ...f, titular: e.target.value }))} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Tipo</label>
                                <select className="form-input" value={form.tipo} id="emitir-tipo"
                                    onChange={e => setForm(f => ({ ...f, tipo: e.target.value }))}>
                                    <option>Débito</option><option>Crédito</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Red de pago</label>
                                <select className="form-input" value={form.red} id="emitir-red"
                                    onChange={e => setForm(f => ({ ...f, red: e.target.value }))}>
                                    {REDES.map(r => <option key={r}>{r}</option>)}
                                </select>
                            </div>
                            {form.tipo === 'Crédito' && (
                                <div className="form-group">
                                    <label className="form-label">Límite de crédito (S/)</label>
                                    <input className="form-input" type="number" placeholder="0.00" id="emitir-limite"
                                        value={form.limite} onChange={e => setForm(f => ({ ...f, limite: e.target.value }))} />
                                </div>
                            )}
                            <div className="flex" style={{ gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
                                <button className="btn btn-ghost" onClick={() => setShowEmitir(false)}>Cancelar</button>
                                <button className="btn btn-primary" id="confirmar-emitir-btn" onClick={() => setShowEmitir(false)}>Emitir</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal Bloquear */}
            {confirmBloquear && (
                <div className="modal-overlay" onClick={() => setConfirmBloquear(null)}>
                    <div className="modal-box animate-in" onClick={e => e.stopPropagation()} style={{ maxWidth: 380 }}>
                        <h2 className="modal-title" style={{ color: 'var(--danger)' }}>⚠️ Bloquear Tarjeta</h2>
                        <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 20 }}>
                            ¿Confirmas el bloqueo de la tarjeta <strong style={{ color: 'var(--text-primary)' }}>{confirmBloquear.numero}</strong> de {confirmBloquear.titular}?
                        </p>
                        <div className="flex" style={{ gap: 10, justifyContent: 'flex-end' }}>
                            <button className="btn btn-ghost" onClick={() => setConfirmBloquear(null)}>Cancelar</button>
                            <button className="btn btn-danger" id="confirmar-bloqueo-btn" onClick={() => setConfirmBloquear(null)}>Bloquear</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
