import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Login.css'

export default function Login() {
    const { login } = useAuth()
    const navigate = useNavigate()
    const [form, setForm] = useState({ email: '', password: '' })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

    const submit = async e => {
        e.preventDefault()
        setLoading(true)
        setError('')
        await new Promise(r => setTimeout(r, 600))
        const ok = login(form)
        if (ok) {
            navigate('/dashboard')
        } else {
            setError('Credenciales incorrectas. Verifica tu correo y contraseña.')
        }
        setLoading(false)
    }

    return (
        <div className="login-page">
            {/* Background blobs */}
            <div className="login-bg">
                <div className="blob blob-1" />
                <div className="blob blob-2" />
                <div className="blob blob-3" />
            </div>

            <div className="login-card animate-in">
                {/* Header */}
                <div className="login-header">
                    <div className="login-logo">BCP</div>
                    <h1 className="login-title">Sistema de Información</h1>
                    <p className="login-subtitle">Inicia sesión para continuar</p>
                </div>

                {/* Form */}
                <form onSubmit={submit} className="login-form">
                    <div className="form-group">
                        <label className="form-label" htmlFor="email">Correo electrónico</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            className="form-input"
                            placeholder="usuario@bcp.com"
                            value={form.email}
                            onChange={handle}
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="password">Contraseña</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            className="form-input"
                            placeholder="••••••••"
                            value={form.password}
                            onChange={handle}
                            autoComplete="current-password"
                            required
                        />
                    </div>

                    {error && (
                        <div className="login-error" role="alert">
                            ⚠️ {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="btn btn-primary login-btn"
                        id="login-submit-btn"
                        disabled={loading}
                    >
                        {loading ? <span className="login-spinner" /> : '🔒 Iniciar Sesión'}
                    </button>
                </form>

                {/* Demo credentials */}
                <div className="login-hints">
                    <p className="login-hints-title">Credenciales de prueba</p>
                    <div className="login-hints-grid">
                        {[
                            ['cliente@bcp.com', 'Cliente'],
                            ['cajero@bcp.com', 'Cajero'],
                            ['asesor@bcp.com', 'Asesor'],
                            ['admin@bcp.com', 'Admin TI'],
                        ].map(([email, role]) => (
                            <button
                                key={email}
                                type="button"
                                className="hint-chip"
                                onClick={() => setForm({ email, password: '123456' })}
                            >
                                <span className="hint-role">{role}</span>
                                <span className="hint-email">{email}</span>
                            </button>
                        ))}
                    </div>
                    <p className="hint-pass">Contraseña: <strong>123456</strong></p>
                </div>
            </div>
        </div>
    )
}
