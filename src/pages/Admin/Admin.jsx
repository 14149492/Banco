import { useState } from 'react'
import './Admin.css'

const USUARIOS = [
    { id: 'USR-01', nombre: 'Ana García', email: 'cliente@bcp.com', rol: 'Cliente', estado: 'Activo', ultimo: '01/04/2026' },
    { id: 'USR-02', nombre: 'Luis Ramos', email: 'cajero@bcp.com', rol: 'Cajero', estado: 'Activo', ultimo: '01/04/2026' },
    { id: 'USR-03', nombre: 'María Torres', email: 'asesor@bcp.com', rol: 'Asesor', estado: 'Activo', ultimo: '31/03/2026' },
    { id: 'USR-04', nombre: 'Carlos Díaz', email: 'gerente@bcp.com', rol: 'Gerente', estado: 'Activo', ultimo: '01/04/2026' },
    { id: 'USR-05', nombre: 'Admin Sistema', email: 'admin@bcp.com', rol: 'Admin TI', estado: 'Activo', ultimo: '01/04/2026' },
    { id: 'USR-06', nombre: 'Rosa Huanca', email: 'rhuanca@bcp.com', rol: 'Cajero', estado: 'Inactivo', ultimo: '15/03/2026' },
]

const AUDITORIA = [
    { ts: '01/04 11:42', usuario: 'cajero@bcp.com', accion: 'Registrar Depósito TX-0091', ip: '192.168.1.10', nivel: 'INFO' },
    { ts: '01/04 11:30', usuario: 'cajero@bcp.com', accion: 'Registrar Transferencia TX-0090', ip: '192.168.1.10', nivel: 'INFO' },
    { ts: '01/04 11:18', usuario: 'cajero@bcp.com', accion: 'Pago Servicio TX-0089', ip: '192.168.1.10', nivel: 'INFO' },
    { ts: '01/04 10:55', usuario: 'asesor@bcp.com', accion: 'Solicitud Crédito CRD-005', ip: '192.168.1.12', nivel: 'INFO' },
    { ts: '01/04 09:30', usuario: 'admin@bcp.com', accion: 'Creación usuario USR-06', ip: '192.168.1.1', nivel: 'WARN' },
    { ts: '31/03 18:00', usuario: 'rhuanca@bcp.com', accion: 'Intento de acceso fallido (x3)', ip: '10.0.0.55', nivel: 'ERROR' },
]

const ROL_BADGE = { 'Cliente': 'badge-info', 'Cajero': 'badge-blue', 'Asesor': 'badge-blue', 'Gerente': 'badge-warning', 'Admin TI': 'badge-danger' }
const NIVEL_BADGE = { 'INFO': 'badge-success', 'WARN': 'badge-warning', 'ERROR': 'badge-danger' }

export default function Admin() {
    const [tab, setTab] = useState('usuarios')
    const [showNuevoModal, setShowNuevoModal] = useState(false)
    const [form, setForm] = useState({ nombre: '', email: '', rol: 'Cliente', password: '' })
    const [success, setSuccess] = useState(false)
    const [filterNivel, setFilterNivel] = useState('todos')

    const handleCrear = e => {
        e.preventDefault()
        setShowNuevoModal(false)
        setSuccess(true)
        setTimeout(() => setSuccess(false), 3000)
        setForm({ nombre: '', email: '', rol: 'Cliente', password: '' })
    }

    const filteredAudit = filterNivel === 'todos'
        ? AUDITORIA
        : AUDITORIA.filter(e => e.nivel === filterNivel)

    return (
        <div className="animate-in" id="admin-page">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Administración</h1>
                    <p className="page-subtitle">Gestión de usuarios y auditoría del sistema BCP</p>
                </div>
                {tab === 'usuarios' && (
                    <button className="btn btn-primary" id="nuevo-usuario-btn" onClick={() => setShowNuevoModal(true)}>
                        + Nuevo Usuario
                    </button>
                )}
            </div>

            {success && (
                <div className="tx-success animate-in" style={{ marginBottom: 16 }}>
                    ✅ Usuario creado exitosamente
                </div>
            )}

            {/* Tabs */}
            <div className="ctas-tabs">
                {[['usuarios', '👥 Gestionar Usuarios'], ['auditoria', '📜 Log Auditoría'], ['pagos', '💳 Registrar Pago']].map(([k, l]) => (
                    <button key={k} className={`ctas-tab ${tab === k ? 'active' : ''}`} onClick={() => setTab(k)}>{l}</button>
                ))}
            </div>

            {/* USUARIOS */}
            {tab === 'usuarios' && (
                <div className="table-wrapper">
                    <table id="usuarios-table">
                        <thead><tr>
                            <th>ID</th><th>Nombre</th><th>Email</th><th>Rol</th><th>Estado</th><th>Último acceso</th><th>Acciones</th>
                        </tr></thead>
                        <tbody>
                            {USUARIOS.map(u => (
                                <tr key={u.id}>
                                    <td><code style={{ fontSize: 11, color: 'var(--bcp-gold)' }}>{u.id}</code></td>
                                    <td style={{ fontWeight: 600 }}>{u.nombre}</td>
                                    <td style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{u.email}</td>
                                    <td><span className={`badge ${ROL_BADGE[u.rol]}`}>{u.rol}</span></td>
                                    <td><span className={`badge ${u.estado === 'Activo' ? 'badge-success' : 'badge-warning'}`}>{u.estado}</span></td>
                                    <td style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{u.ultimo}</td>
                                    <td>
                                        <div className="flex" style={{ gap: 6 }}>
                                            <button className="btn btn-ghost" style={{ padding: '4px 8px', fontSize: 11 }} id={`editar-${u.id}-btn`}>Editar</button>
                                            <button className="btn btn-danger" style={{ padding: '4px 8px', fontSize: 11 }} id={`deshabilitar-${u.id}-btn`}>
                                                {u.estado === 'Activo' ? 'Inhabilitar' : 'Habilitar'}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* AUDITORIA */}
            {tab === 'auditoria' && (
                <div className="card animate-in">
                    <div className="flex justify-between items-center" style={{ marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
                        <p className="section-title" style={{ margin: 0 }}>Log de Auditoría del Sistema</p>
                        <div className="flex" style={{ gap: 6 }}>
                            {['todos', 'INFO', 'WARN', 'ERROR'].map(n => (
                                <button key={n} className={`btn ${filterNivel === n ? 'btn-primary' : 'btn-ghost'}`}
                                    style={{ padding: '5px 12px', fontSize: 11 }}
                                    onClick={() => setFilterNivel(n)} id={`filter-${n.toLowerCase()}-btn`}>{n}</button>
                            ))}
                        </div>
                    </div>
                    <div className="table-wrapper">
                        <table id="auditoria-table">
                            <thead><tr><th>Timestamp</th><th>Usuario</th><th>Acción</th><th>IP</th><th>Nivel</th></tr></thead>
                            <tbody>
                                {filteredAudit.map((e, i) => (
                                    <tr key={i}>
                                        <td style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--text-secondary)' }}>{e.ts}</td>
                                        <td style={{ fontSize: 12 }}>{e.usuario}</td>
                                        <td style={{ color: 'var(--text-secondary)' }}>{e.accion}</td>
                                        <td style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--text-muted)' }}>{e.ip}</td>
                                        <td><span className={`badge ${NIVEL_BADGE[e.nivel]}`}>{e.nivel}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* REGISTRAR PAGO */}
            {tab === 'pagos' && (
                <div className="card animate-in" style={{ maxWidth: 560 }}>
                    <p className="section-title">Registrar Pago de Crédito</p>
                    <div className="flex-col" style={{ gap: 16 }}>
                        <div className="form-group">
                            <label className="form-label">ID de Crédito</label>
                            <select className="form-input" id="pago-credito-id">
                                <option>CRD-001 — Luis Vargas · Personal</option>
                                <option>CRD-002 — Rosa Mamani · Hipotecario</option>
                            </select>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                            <div className="form-group">
                                <label className="form-label">Monto pagado (S/)</label>
                                <input className="form-input" type="number" placeholder="720.00" id="pago-monto" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Fecha de pago</label>
                                <input className="form-input" type="date" id="pago-fecha" defaultValue="2026-04-01" />
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Método de pago</label>
                            <select className="form-input" id="pago-metodo">
                                <option>Descuento en cuenta</option>
                                <option>Pago en ventanilla</option>
                                <option>Transferencia</option>
                            </select>
                        </div>
                        <div className="flex" style={{ justifyContent: 'flex-end' }}>
                            <button className="btn btn-primary" id="registrar-pago-btn">Registrar Pago</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal Nuevo Usuario */}
            {showNuevoModal && (
                <div className="modal-overlay" onClick={() => setShowNuevoModal(false)}>
                    <div className="modal-box animate-in" onClick={e => e.stopPropagation()}>
                        <h2 className="modal-title">Nuevo Usuario</h2>
                        <form onSubmit={handleCrear} className="flex-col" style={{ gap: 14 }}>
                            <div className="form-group">
                                <label className="form-label">Nombre completo</label>
                                <input className="form-input" required placeholder="Nombre" id="nuevo-nombre"
                                    value={form.nombre} onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Correo electrónico</label>
                                <input className="form-input" type="email" required placeholder="usuario@bcp.com" id="nuevo-email"
                                    value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Rol</label>
                                <select className="form-input" value={form.rol} id="nuevo-rol"
                                    onChange={e => setForm(f => ({ ...f, rol: e.target.value }))}>
                                    {['Cliente', 'Cajero', 'Asesor', 'Gerente', 'Admin TI'].map(r => <option key={r}>{r}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Contraseña inicial</label>
                                <input className="form-input" type="password" required placeholder="••••••••" id="nuevo-password"
                                    value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
                            </div>
                            <div className="flex" style={{ gap: 10, justifyContent: 'flex-end', marginTop: 6 }}>
                                <button type="button" className="btn btn-ghost" onClick={() => setShowNuevoModal(false)}>Cancelar</button>
                                <button type="submit" className="btn btn-primary" id="confirmar-usuario-btn">Crear Usuario</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
