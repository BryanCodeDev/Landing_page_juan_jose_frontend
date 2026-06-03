import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';
import useAuthStore from '../../store/authStore';

function EyeIcon({ open }) {
  return open ? (
    <svg fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" width="18" height="18">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22" />
    </svg>
  ) : (
    <svg fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" width="18" height="18">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function PasswordStrength({ password }) {
  const getStrength = (pw) => {
    if (!pw) return 0;
    let score = 0;
    if (pw.length >= 6) score++;
    if (pw.length >= 10) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score;
  };
  const strength = getStrength(password);
  const labels = ['', 'Muy débil', 'Débil', 'Regular', 'Buena', 'Fuerte'];
  if (!password) return null;
  return (
    <div className={`em-strength-wrap em-strength-${strength}`}>
      <div className="em-strength-bar-wrap">
        {[1, 2, 3, 4, 5].map((i) => (
          <div className="em-strength-bar" key={i} />
        ))}
      </div>
      <p className="em-strength-label">{labels[strength]}</p>
    </div>
  );
}

export default function Register() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const password = watch('password', '');

  const onSubmit = async (data) => {
    setLoading(true);
    setServerError('');
    try {
      const response = await api.post('/auth/register', { nombre: data.nombre, username: data.username, email: data.email, telefono: data.telefono, password: data.password });
      login(response.data.user, response.data.token);
      navigate('/dashboard');
    } catch (error) {
      setServerError(error.response?.data?.message || 'Error al registrarte. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="em-reg-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        .em-reg-page {
          min-height: 100vh;
          font-family: 'DM Sans', sans-serif;
          display: grid;
          grid-template-columns: 1fr 1fr;
          --navy: #0f2d56;
          --navy-mid: #1a4a7a;
          --gold: #c9952a;
          --gold-bright: #e8a82e;
          --error: #dc2626;
          --radius: 10px;
        }

        @media (max-width: 768px) {
          .em-reg-page { grid-template-columns: 1fr; }
          .em-reg-panel { display: none; }
        }

        /* Left panel */
        .em-reg-panel {
          background: var(--navy);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 48px;
          position: relative;
          overflow: hidden;
        }
        .em-reg-panel-geo {
          position: absolute;
          width: 500px;
          height: 500px;
          border: 1px solid rgba(201,149,42,0.1);
          border-radius: 50%;
          top: -150px;
          left: -150px;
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
        }
        .em-panel-body { position: relative; }
        .em-panel-tag {
          display: inline-block;
          background: rgba(201,149,42,0.15);
          border: 1px solid rgba(201,149,42,0.3);
          color: var(--gold-bright);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 5px 12px;
          border-radius: 100px;
          margin-bottom: 20px;
        }
        .em-panel-title {
          font-family: 'Playfair Display', serif;
          font-size: 32px;
          font-weight: 700;
          color: #fff;
          line-height: 1.25;
          margin-bottom: 16px;
        }
        .em-panel-title em { font-style: normal; color: var(--gold-bright); }
        .em-panel-desc { font-size: 15px; color: rgba(255,255,255,0.5); font-weight: 300; line-height: 1.7; margin-bottom: 36px; }

        .em-roles {
          display: flex;
          flex-direction: column;
          gap: 12px;
          position: relative;
        }
        .em-role-card {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          padding: 16px 20px;
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .em-role-icon {
          width: 36px;
          height: 36px;
          background: rgba(201,149,42,0.15);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .em-role-icon svg { width: 18px; height: 18px; stroke: var(--gold-bright); fill: none; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
        .em-role-name { font-size: 14px; font-weight: 600; color: #fff; margin-bottom: 2px; }
        .em-role-desc { font-size: 12px; color: rgba(255,255,255,0.45); font-weight: 300; }
        .em-panel-footer { font-size: 12px; color: rgba(255,255,255,0.3); position: relative; }

        /* Right form */
        .em-reg-form-side {
          background: #fff;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 48px 40px;
        }
        .em-reg-form-box {
          width: 100%;
          max-width: 420px;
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
          font-size: 28px;
          font-weight: 700;
          color: var(--navy);
          margin-bottom: 8px;
        }
        .em-form-subtitle {
          font-size: 15px;
          color: #64748b;
          margin-bottom: 28px;
          font-weight: 300;
        }
        .em-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        @media (max-width: 480px) { .em-row { grid-template-columns: 1fr; } }

        .em-field { margin-bottom: 16px; }
        .em-label {
          display: block;
          font-size: 13px;
          font-weight: 500;
          color: var(--navy);
          margin-bottom: 6px;
        }
        .em-label .em-optional {
          font-weight: 300;
          color: #94a3b8;
          font-size: 11px;
          margin-left: 4px;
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
        .em-input.error { border-color: #dc2626; background: #fff5f5; }
        .em-input-pass { padding-right: 44px; }
        .em-pass-toggle {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          color: #94a3b8;
          display: flex;
          padding: 0;
        }
        .em-pass-toggle:hover { color: var(--navy); }
        .em-field-error {
          font-size: 12px;
          color: #dc2626;
          margin-top: 4px;
        }
        .em-server-error {
          background: #fef2f2;
          border: 1px solid #fecaca;
          border-radius: var(--radius);
          padding: 12px 16px;
          font-size: 14px;
          color: #dc2626;
          margin-bottom: 16px;
        }
        .em-section-sep {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #94a3b8;
          margin: 20px 0 14px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .em-section-sep::after {
          content: '';
          flex: 1;
          height: 1px;
          background: #e2e8f0;
        }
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
          margin-top: 8px;
          transition: background 0.2s, opacity 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .em-submit:hover:not(:disabled) { background: var(--navy-mid); }
        .em-submit:disabled { opacity: 0.6; cursor: not-allowed; }
        .em-spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: em-spin 0.7s linear infinite;
        }
        @keyframes em-spin { to { transform: rotate(360deg); } }
        .em-terms {
          font-size: 12px;
          color: #94a3b8;
          text-align: center;
          margin-top: 14px;
          line-height: 1.6;
        }
        .em-terms a { color: var(--navy); font-weight: 500; text-decoration: none; }
        .em-terms a:hover { text-decoration: underline; }
        .em-form-footer {
          margin-top: 20px;
          text-align: center;
          font-size: 14px;
          color: #64748b;
        }
        .em-form-footer a { color: var(--navy); font-weight: 600; text-decoration: none; }
        .em-form-footer a:hover { text-decoration: underline; }

        .em-strength-wrap { margin-top: 8px; }
        .em-strength-bar-wrap { display: flex; gap: 4px; margin-bottom: 5px; }
        .em-strength-bar {
          flex: 1;
          height: 3px;
          border-radius: 2px;
          background: #e2e8f0;
          transition: background 0.3s;
        }
        .em-strength-1 .em-strength-bar:nth-child(1) { background: #ef4444; }
        .em-strength-1 .em-strength-label { color: #ef4444; }
        .em-strength-2 .em-strength-bar:nth-child(-n+2) { background: #f97316; }
        .em-strength-2 .em-strength-label { color: #f97316; }
        .em-strength-3 .em-strength-bar:nth-child(-n+3) { background: #eab308; }
        .em-strength-3 .em-strength-label { color: #eab308; }
        .em-strength-4 .em-strength-bar:nth-child(-n+4) { background: #22c55e; }
        .em-strength-4 .em-strength-label { color: #22c55e; }
        .em-strength-5 .em-strength-bar:nth-child(-n+5) { background: #16a34a; }
        .em-strength-5 .em-strength-label { color: #16a34a; }
        .em-strength-label { font-size: 12px; margin: 0; }
      `}</style>

      {/* Left Panel */}
      <aside className="em-reg-panel" aria-hidden="true">
        <div className="em-reg-panel-geo" />
        <Link to="/" className="em-panel-logo">
          <span className="em-panel-logo-dot" />
          EnglishMentor
        </Link>
        <div className="em-panel-body">
          <span className="em-panel-tag">Plataforma de mentoría</span>
          <h2 className="em-panel-title">
            Comienza tu camino hacia el <em>inglés fluido</em>
          </h2>
          <p className="em-panel-desc">
            Una plataforma diseñada para estudiantes, profesores y administradores. Tu rol, tus herramientas.
          </p>
          <div className="em-roles">
            {[
              {
                name: 'Estudiante',
                desc: 'Agenda sesiones y gestiona tu progreso',
                icon: <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>,
              },
              {
                name: 'Profesor',
                desc: 'Gestiona horarios y tus estudiantes',
                icon: <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" /></svg>,
              },
              {
                name: 'Administrador',
                desc: 'Supervisa toda la operación',
                icon: <svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>,
              },
            ].map((r) => (
              <div className="em-role-card" key={r.name}>
                <div className="em-role-icon">{r.icon}</div>
                <div>
                  <div className="em-role-name">{r.name}</div>
                  <div className="em-role-desc">{r.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="em-panel-footer">© 2025 EnglishMentor</p>
      </aside>

      {/* Form Side */}
      <main className="em-reg-form-side">
        <div className="em-reg-form-box">
          <p className="em-form-eyebrow">Registro gratuito</p>
          <h1 className="em-form-title">Crea tu Cuenta</h1>
          <p className="em-form-subtitle">Sin tarjeta de crédito. Sin compromisos.</p>

          {serverError && (
            <div className="em-server-error" role="alert">{serverError}</div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* Información personal */}
            <div className="em-row">
              <div className="em-field">
                <label className="em-label" htmlFor="reg-nombre">Nombre completo</label>
                <input
                  id="reg-nombre"
                  type="text"
                  autoComplete="name"
                  placeholder="Juan Pérez"
                  className={`em-input${errors.nombre ? ' error' : ''}`}
                  {...register('nombre', { required: 'El nombre es requerido' })}
                />
                {errors.nombre && <p className="em-field-error" role="alert">{errors.nombre.message}</p>}
              </div>
              <div className="em-field">
                <label className="em-label" htmlFor="reg-username">Username</label>
                <input
                  id="reg-username"
                  type="text"
                  autoComplete="username"
                  placeholder="juanp"
                  className={`em-input${errors.username ? ' error' : ''}`}
                  {...register('username', {
                    required: 'El username es requerido',
                    minLength: { value: 3, message: 'Mínimo 3 caracteres' },
                    pattern: { value: /^[a-z0-9_]+$/i, message: 'Solo letras, números y _' },
                  })}
                />
                {errors.username && <p className="em-field-error" role="alert">{errors.username.message}</p>}
              </div>
            </div>

            <div className="em-row">
              <div className="em-field">
                <label className="em-label" htmlFor="reg-email">Correo electrónico</label>
                <input
                  id="reg-email"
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
                <label className="em-label" htmlFor="reg-telefono">
                  Teléfono <span className="em-optional">(opcional)</span>
                </label>
                <input
                  id="reg-telefono"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+57 300 123 4567"
                  className="em-input"
                  {...register('telefono')}
                />
              </div>
            </div>

            <p className="em-section-sep">Contraseña</p>

            <div className="em-field">
              <label className="em-label" htmlFor="reg-password">Contraseña</label>
              <div className="em-input-wrap">
                <input
                  id="reg-password"
                  type={showPass ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Mínimo 6 caracteres"
                  className={`em-input em-input-pass${errors.password ? ' error' : ''}`}
                  {...register('password', {
                    required: 'La contraseña es requerida',
                    minLength: { value: 6, message: 'Mínimo 6 caracteres' },
                  })}
                />
                <button
                  type="button"
                  className="em-pass-toggle"
                  onClick={() => setShowPass(!showPass)}
                  aria-label={showPass ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                  <EyeIcon open={showPass} />
                </button>
              </div>
              {errors.password && <p className="em-field-error" role="alert">{errors.password.message}</p>}
              <PasswordStrength password={password} />
            </div>

            <div className="em-field">
              <label className="em-label" htmlFor="reg-confirm">Confirmar contraseña</label>
              <div className="em-input-wrap">
                <input
                  id="reg-confirm"
                  type={showConfirm ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Repite tu contraseña"
                  className={`em-input em-input-pass${errors.confirmPassword ? ' error' : ''}`}
                  {...register('confirmPassword', {
                    required: 'Confirma tu contraseña',
                    validate: (val) => val === password || 'Las contraseñas no coinciden',
                  })}
                />
                <button
                  type="button"
                  className="em-pass-toggle"
                  onClick={() => setShowConfirm(!showConfirm)}
                  aria-label={showConfirm ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                  <EyeIcon open={showConfirm} />
                </button>
              </div>
              {errors.confirmPassword && <p className="em-field-error" role="alert">{errors.confirmPassword.message}</p>}
            </div>

            <button type="submit" className="em-submit" disabled={loading}>
              {loading ? (
                <><span className="em-spinner" aria-hidden="true" />Creando tu cuenta...</>
              ) : (
                'Crear Cuenta Gratis'
              )}
            </button>
          </form>

          <p className="em-terms">
            Al registrarte, aceptas nuestros{' '}
            <Link to="/terms">Términos de Servicio</Link> y{' '}
            <Link to="/privacy">Política de Privacidad</Link>.
          </p>

          <p className="em-form-footer">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login">Inicia sesión</Link>
          </p>
        </div>
      </main>
    </div>
  );
}