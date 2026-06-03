import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';
import useAuthStore from '../../store/authStore';

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [showPass, setShowPass] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    setServerError('');
    try {
      const response = await api.post('/auth/login', data);
      login(response.data.user, response.data.token);
      navigate('/dashboard');
    } catch (error) {
      setServerError(error.response?.data?.message || 'Credenciales inválidas. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="em-auth-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        .em-auth-page {
          min-height: 100vh;
          font-family: 'DM Sans', sans-serif;
          display: grid;
          grid-template-columns: 1fr 1fr;
          --navy: #0f2d56;
          --navy-mid: #1a4a7a;
          --gold: #c9952a;
          --gold-light: #fdf3e3;
          --gold-bright: #e8a82e;
          --error: #dc2626;
          --radius: 10px;
        }

        @media (max-width: 768px) {
          .em-auth-page { grid-template-columns: 1fr; }
          .em-auth-panel { display: none; }
        }

        /* Left decorative panel */
        .em-auth-panel {
          background: var(--navy);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 48px;
          position: relative;
          overflow: hidden;
        }
        .em-panel-geo {
          position: absolute;
          width: 400px;
          height: 400px;
          border: 1px solid rgba(201,149,42,0.12);
          border-radius: 50%;
          bottom: -100px;
          right: -100px;
        }
        .em-panel-geo::after {
          content: '';
          position: absolute;
          inset: 50px;
          border: 1px solid rgba(201,149,42,0.08);
          border-radius: 50%;
        }
        .em-panel-logo {
          font-family: 'Playfair Display', serif;
          font-size: 22px;
          font-weight: 700;
          color: #fff;
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          position: relative;
        }
        .em-panel-logo-dot {
          width: 8px;
          height: 8px;
          background: var(--gold);
          border-radius: 50%;
          display: inline-block;
        }
        .em-panel-content { position: relative; }
        .em-panel-quote {
          font-family: 'Playfair Display', serif;
          font-size: 28px;
          font-weight: 600;
          color: #fff;
          line-height: 1.35;
          margin-bottom: 20px;
        }
        .em-panel-quote em { font-style: normal; color: var(--gold-bright); }
        .em-panel-sub { font-size: 15px; color: rgba(255,255,255,0.55); font-weight: 300; line-height: 1.7; }
        .em-panel-features { display: flex; flex-direction: column; gap: 14px; margin-top: 36px; position: relative; }
        .em-panel-feature { display: flex; align-items: center; gap: 12px; }
        .em-panel-feature-check {
          width: 22px;
          height: 22px;
          background: rgba(201,149,42,0.2);
          border: 1px solid rgba(201,149,42,0.4);
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .em-panel-feature-check svg { width: 12px; height: 12px; stroke: var(--gold-bright); }
        .em-panel-feature span { font-size: 14px; color: rgba(255,255,255,0.65); font-weight: 300; }
        .em-panel-footer {
          font-size: 12px;
          position: relative;
          color: rgba(255,255,255,0.3);
        }

        /* Right form side */
        .em-auth-form-side {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 48px 40px;
          background: #fff;
          overflow-y: auto;
        }
        .em-form-box {
          width: 100%;
          max-width: 400px;
        }
        .em-form-eyebrow {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 10px;
        }
        .em-form-title {
          font-family: 'Playfair Display', serif;
          font-size: 30px;
          font-weight: 700;
          color: var(--navy);
          margin-bottom: 8px;
        }
        .em-form-subtitle {
          font-size: 14px;
          color: #64748b;
          margin-bottom: 28px;
          font-weight: 300;
        }

        /* Fields */
        .em-field { margin-bottom: 20px; }
        .em-label {
          display: block;
          font-size: 13px;
          font-weight: 500;
          color: var(--navy);
          margin-bottom: 7px;
        }
        .em-input-wrap { position: relative; }
        .em-input {
          width: 100%;
          padding: 11px 14px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: #1a1a2e;
          background: #f8f9fc;
          border: 1.5px solid #e2e8f0;
          border-radius: var(--radius);
          outline: none;
          transition: border-color 0.2s, background 0.2s;
          -webkit-appearance: none;
        }
        .em-input::placeholder { color: #94a3b8; }
        .em-input:focus { border-color: var(--navy-mid); background: #fff; }
        .em-input.error { border-color: var(--error); background: #fff5f5; }
        .em-input-pass { padding-right: 48px; }
        .em-pass-toggle {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          color: #94a3b8;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
        }
        .em-pass-toggle:hover { color: var(--navy); }
        .em-pass-toggle svg { width: 18px; height: 18px; }
        .em-field-error {
          font-size: 12px;
          color: var(--error);
          margin-top: 5px;
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .em-server-error {
          background: #fef2f2;
          border: 1px solid #fecaca;
          border-radius: var(--radius);
          padding: 12px 16px;
          font-size: 14px;
          color: var(--error);
          margin-bottom: 20px;
        }

        .em-forgot {
          display: block;
          text-align: right;
          font-size: 13px;
          color: var(--gold);
          text-decoration: none;
          margin-top: -12px;
          margin-bottom: 24px;
          font-weight: 500;
        }
        .em-forgot:hover { text-decoration: underline; }

        .em-submit {
          width: 100%;
          padding: 14px;
          background: var(--navy);
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 600;
          border: none;
          border-radius: var(--radius);
          cursor: pointer;
          transition: background 0.2s, opacity 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .em-submit:hover:not(:disabled) { background: var(--navy-mid); }
        .em-submit:disabled { opacity: 0.6; cursor: not-allowed; }

        .em-divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 24px 0;
          color: #cbd5e1;
          font-size: 12px;
        }
        .em-divider::before, .em-divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: #e2e8f0;
        }

        .em-form-footer {
          margin-top: 24px;
          text-align: center;
          font-size: 14px;
          color: #64748b;
        }
        .em-form-footer a {
          color: var(--navy);
          font-weight: 600;
          text-decoration: none;
        }
        .em-form-footer a:hover { text-decoration: underline; }

        .em-spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: em-spin 0.7s linear infinite;
        }
        @keyframes em-spin { to { transform: rotate(360deg); } }
      `}</style>

      {/* Left Panel */}
      <aside className="em-auth-panel" aria-hidden="true">
        <div className="em-panel-geo" />
        <Link to="/" className="em-panel-logo">
          <span className="em-panel-logo-dot" />
          EnglishMentor
        </Link>
        <div className="em-panel-content">
          <p className="em-panel-quote">
            El inglés que necesitas para <em>abrir nuevas puertas</em> en tu carrera.
          </p>
          <p className="em-panel-sub">
            Más de 500 estudiantes ya están aprendiendo con nosotros. Únete y transforma tu futuro.
          </p>
          <div className="em-panel-features">
            {['Profesores certificados nativos', 'Clases 1:1 personalizadas', 'Horarios completamente flexibles', 'Progreso medible y garantizado'].map((f) => (
              <div className="em-panel-feature" key={f}>
                <div className="em-panel-feature-check">
                  <svg fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="em-panel-footer">
          © 2025 EnglishMentor
        </p>
      </aside>

      {/* Form Side */}
      <main className="em-auth-form-side">
        <div className="em-form-box">
          <p className="em-form-eyebrow">Bienvenido a EnglishMentor</p>
          <h1 className="em-form-title">Iniciar Sesión</h1>
          <p className="em-form-subtitle">Continúa tu camino hacia la fluidez.</p>

          {serverError && (
            <div className="em-server-error" role="alert">{serverError}</div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="em-field">
              <label className="em-label" htmlFor="login-email">Correo electrónico</label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="tu@correo.com"
                className={`em-input${errors.email ? ' error' : ''}`}
                {...register('email', {
                  required: 'El correo es requerido',
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Correo inválido' },
                })}
              />
              {errors.email && <p className="em-field-error" role="alert">{errors.email.message}</p>}
            </div>

            <div className="em-field">
              <label className="em-label" htmlFor="login-password">Contraseña</label>
              <div className="em-input-wrap">
                <input
                  id="login-password"
                  type={showPass ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Tu contraseña"
                  className={`em-input em-input-pass${errors.password ? ' error' : ''}`}
                  {...register('password', { required: 'La contraseña es requerida' })}
                />
                <button
                  type="button"
                  className="em-pass-toggle"
                  onClick={() => setShowPass(!showPass)}
                  aria-label={showPass ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                  {showPass ? (
                    <svg fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22" />
                    </svg>
                  ) : (
                    <svg fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
              {errors.password && <p className="em-field-error" role="alert">{errors.password.message}</p>}
            </div>

            <Link to="/forgot-password" className="em-forgot">¿Olvidaste tu contraseña?</Link>

            <button type="submit" className="em-submit" disabled={loading}>
              {loading ? (
                <><span className="em-spinner" aria-hidden="true" />Verificando...</>
              ) : (
                'Iniciar Sesión'
              )}
            </button>
          </form>

          <p className="em-form-footer">
            ¿No tienes cuenta?{' '}
            <Link to="/register">Regístrate gratis</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
