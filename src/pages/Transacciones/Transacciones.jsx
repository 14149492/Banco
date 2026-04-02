import { useState } from 'react'
import './Transacciones.css'

const TX_LIST = [
    { id: 'TX-0091', tipo: 'Depósito', origen: 'Luis Vargas', destino: 'CTA-001', monto: 'S/ 2,500.00', fecha: '01/04/2026', estado: 'Completado' },
    { id: 'TX-0090', tipo: 'Transferencia', origen: 'CTA-002', destino: 'CTA-001', monto: 'S/ 800.00', fecha: '01/04/2026', estado: 'Completado' },
    { id: 'TX-0089', tipo: 'Pago Servicio', origen: 'CTA-003', destino: 'Luz del Sur', monto: 'S/ 150.00', fecha: '31/03/2026', estado: 'Procesando' },
    { id: 'TX-0088', tipo: 'Retiro', origen: 'CTA-004', destino: 'Cajero ATM', monto: 'S/ 500.00', fecha: '31/03/2026', estado: 'Completado' },
    { id: 'TX-0087', tipo: 'Transferencia', origen: 'CTA-005', destino: 'CTA-003', monto: 'S/ 1,200.00', 'fecha': '30/03/2026', estado: 'Pendiente' },
]

const BADGE = { 'Completado': 'badge-success', 'Procesando': 'badge-warning', 'Pendiente': 'badge-info', 'Rechazado': 'badge-danger' }
const TIPO_ICON = { 'Depósito': '⬇️', 'Transferencia': '↔️', 'Pago Servicio': '📄', 'Retiro': '⬆️' }

const SERVICIOS = ['Luz del Sur', 'Sedapal', 'Claro', 'Movistar', 'Entel', 'Gas Natural']

export default function Transacciones() {
    const [tab, setTab] = useState('lista')
    const [tipoTx, setTipoTx] = useState('deposito')
    const [form, setForm] = useState({ cuenta: 'CTA-001', monto: '', descripcion: '', destino: '', servicio: 'Luz del Sur' })
    const [success, setSuccess] = useState(false)

    const handleSubmit = e => {
        e.preventDefault()
        setSuccess(true)
        setTimeout(() => setSuccess(false), 3000)
        setForm(f => ({ ...f, monto: '', descripcion: '' }))
    }

    return (
        <div className="animate-in" id="transacciones-page">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Transacciones</h1>
                    <p className="page-subtitle">Operaciones financieras BCP</p>
                </div>
            </div>

            {/* Tabs */}
            <div className="ctas-tabs" style={{ marginBottom: 20 }}>
                {[['lista', '📋 Historial'], ['nueva', '➕ Nueva Operación']].map(([k, l]) => (
                    <button key={k} className={`ctas-tab ${tab === k ? 'active' : ''}`} onClick={() => { setTab(k); setSuccess(false) }}>{l}</button>
                ))}
            </div>

            {tab === 'lista' && (
                <div className="table-wrapper">
                    <table id="transacciones-table">
                        <thead><tr>
                            <th>ID</th><th>Tipo</th><th>Origen</th><th>Destino</th><th>Monto</th><th>Fecha</th><th>Estado</th>
                        </tr></thead>
                        <tbody>
                            {TX_LIST.map(tx => (
                                <tr key={tx.id}>
                                    <td><code style={{ fontSize: 11, color: 'var(--bcp-gold)' }}>{tx.id}</code></td>
                                    <td>
                                        <span style={{ marginRight: 6 }}>{TIPO_ICON[tx.tipo]}</span>
                                        <span style={{ fontWeight: 600 }}>{tx.tipo}</span>
                                    </td>
                                    <td style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{tx.origen}</td>
                                    <td style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{tx.destino}</td>
                                    <td style={{ fontWeight: 700 }}>{tx.monto}</td>
                                    <td style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{tx.fecha}</td>
                                    <td><span className={`badge ${BADGE[tx.estado]}`}>{tx.estado}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {tab === 'nueva' && (
                <div className="tx-new-grid">
                    {/* Tipo selector */}
                    <div className="tx-tipo-panel card">
                        <p className="section-title">Tipo de Operación</p>
                        {[
                            { key: 'deposito', icon: '⬇️', label: 'Depositar Fondos' },
                            { key: 'retiro', icon: '⬆️', label: 'Retirar Fondos' },
                            { key: 'transferencia', icon: '↔️', label: 'Transferir Fondos' },
                            { key: 'servicio', icon: '📄', label: 'Pagar Servicio' },
                        ].map(t => (
                            <button
                                key={t.key}
                                className={`tx-tipo-btn ${tipoTx === t.key ? 'active' : ''}`}
                                onClick={() => setTipoTx(t.key)}
                                id={`tipo-${t.key}-btn`}
                            >
                                <span style={{ fontSize: 20 }}>{t.icon}</span>
                                <span>{t.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Form */}
                    <div className="card">
                        <p className="section-title">
                            {tipoTx === 'deposito' && 'Depositar Fondos'}
                            {tipoTx === 'retiro' && 'Retirar Fondos'}
                            {tipoTx === 'transferencia' && 'Transferir Fondos'}
                            {tipoTx === 'servicio' && 'Pagar Servicio'}
                        </p>

                        {success && (
                            <div className="tx-success animate-in">
                                ✅ Operación registrada exitosamente
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="flex-col" style={{ gap: 16 }}>
                            <div className="form-group">
                                <label className="form-label">Cuenta origen</label>
                                <select className="form-input" value={form.cuenta}
                                    onChange={e => setForm(f => ({ ...f, cuenta: e.target.value }))} id="cuenta-origen">
                                    <option>CTA-001 — Ana García</option>
                                    <option>CTA-002 — Luis Vargas</option>
                                    <option>CTA-003 — Rosa Mamani</option>
                                </select>
                            </div>

                            {tipoTx === 'transferencia' && (
                                <div className="form-group">
                                    <label className="form-label">Cuenta destino</label>
                                    <input className="form-input" placeholder="Número de cuenta destino"
                                        value={form.destino} onChange={e => setForm(f => ({ ...f, destino: e.target.value }))} id="cuenta-destino" />
                                </div>
                            )}

                            {tipoTx === 'servicio' && (
                                <div className="form-group">
                                    <label className="form-label">Servicio</label>
                                    <select className="form-input" value={form.servicio}
                                        onChange={e => setForm(f => ({ ...f, servicio: e.target.value }))} id="servicio-select">
                                        {SERVICIOS.map(s => <option key={s}>{s}</option>)}
                                    </select>
                                </div>
                            )}

                            <div className="form-group">
                                <label className="form-label">Monto (S/)</label>
                                <input className="form-input" type="number" placeholder="0.00" min="1"
                                    value={form.monto} onChange={e => setForm(f => ({ ...f, monto: e.target.value }))} required id="monto-input" />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Descripción (opcional)</label>
                                <input className="form-input" placeholder="Motivo de la operación"
                                    value={form.descripcion} onChange={e => setForm(f => ({ ...f, descripcion: e.target.value }))} id="descripcion-input" />
                            </div>

                            <div className="flex" style={{ gap: 10, justifyContent: 'flex-end' }}>
                                <button type="submit" className="btn btn-primary" id="confirmar-tx-btn">
                                    Confirmar Operación
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
