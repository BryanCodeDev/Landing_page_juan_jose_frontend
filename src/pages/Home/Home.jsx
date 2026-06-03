import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useAuthStore from '../../store/authStore';

const benefits = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: 'Clases 1:1 Personalizadas',
    desc: 'Atención individualizada adaptada a tu nivel, ritmo y objetivos específicos.',
    accent: 'navy',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    title: 'Profesores Certificados',
    desc: 'Instructores nativos y certificados con años de experiencia comprobada.',
    accent: 'gold',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: 'Horarios Flexibles',
    desc: 'Reserva sesiones en el horario que mejor se adapte a tu vida.',
    accent: 'navy',
  },
];

const steps = [
  { num: '01', title: 'Crea tu Cuenta', desc: 'Regístrate gratis en menos de 2 minutos y accede a la plataforma.' },
  { num: '02', title: 'Elige tu Profesor', desc: 'Explora perfiles y selecciona al especialista ideal para tus metas.' },
  { num: '03', title: 'Agenda tu Sesión', desc: 'Reserva en el horario que prefieras y recibe confirmación inmediata.' },
  { num: '04', title: 'Aprende y Progresa', desc: 'Asiste a tus clases, sigue tu progreso y alcanza la fluidez.' },
];

const testimonials = [
  {
    quote: 'Pasé de inglés básico a conversacional en 4 meses. Las clases son dinámicas y los profesores extraordinariamente preparados.',
    name: 'María González',
    role: 'Ingeniera de Software',
    initials: 'MG',
  },
  {
    quote: 'Mi puntaje IELTS subió 1.5 puntos en solo 3 meses. El método de EnglishMentor es realmente efectivo y estructurado.',
    name: 'Carlos Ruiz',
    role: 'Candidato a Maestría',
    initials: 'CR',
  },
  {
    quote: 'Logré superar la entrevista técnica en inglés para mi trabajo soñado. El enfoque en vocabulario profesional marcó la diferencia.',
    name: 'Ana Martínez',
    role: 'Diseñadora UX',
    initials: 'AM',
  },
];

function AnimatedCounter({ target, suffix = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    let start = 0;
    const duration = 1800;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      if (ref.current) ref.current.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) requestAnimationFrame(step); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

export default function Home() {
  const { isAuthenticated, user } = useAuthStore();
  const location = useLocation();

  const getDashboardPath = () => {
    if (!user) return '/login';
    switch (user.rol) {
      case 'admin': return '/admin';
      case 'profesor': return '/teacher';
      default: return '/dashboard';
    }
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="em-home">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        .em-home {
          font-family: 'DM Sans', sans-serif;
          color: #1a1a2e;
          background: #fff;
          --navy: #0f2d56;
          --navy-mid: #1a4a7a;
          --navy-light: #e8f0f9;
          --gold: #c9952a;
          --gold-light: #fdf3e3;
          --gold-bright: #e8a82e;
          --text-muted: #64748b;
          --surface: #f8f9fc;
          --radius: 12px;
        }

        .em-home * { box-sizing: border-box; margin: 0; padding: 0; }

        /* ── HERO ── */
        .em-hero {
          position: relative;
          background: var(--navy);
          overflow: hidden;
          padding: 96px 24px 112px;
        }
        .em-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 80% 60% at 70% 50%, #1a4a7a55 0%, transparent 70%);
        }
        .em-hero-geo {
          position: absolute;
          right: -60px;
          top: -60px;
          width: 480px;
          height: 480px;
          border: 1px solid rgba(201,149,42,0.15);
          border-radius: 50%;
        }
        .em-hero-geo::after {
          content: '';
          position: absolute;
          inset: 40px;
          border: 1px solid rgba(201,149,42,0.1);
          border-radius: 50%;
        }
        .em-hero-inner {
          position: relative;
          max-width: 780px;
          margin: 0 auto;
        }
        .em-hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(201,149,42,0.15);
          border: 1px solid rgba(201,149,42,0.35);
          color: #e8b84b;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          padding: 6px 14px;
          border-radius: 100px;
          margin-bottom: 28px;
        }
        .em-hero-badge span { width: 6px; height: 6px; background: #e8b84b; border-radius: 50%; display: block; }
        .em-hero h1 {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(38px, 6vw, 62px);
          font-weight: 700;
          color: #fff;
          line-height: 1.12;
          letter-spacing: -0.02em;
          margin-bottom: 24px;
        }
        .em-hero h1 em {
          font-style: normal;
          color: var(--gold-bright);
        }
        .em-hero p {
          font-size: 18px;
          color: rgba(255,255,255,0.72);
          line-height: 1.7;
          max-width: 560px;
          margin-bottom: 40px;
          font-weight: 300;
        }
        .em-hero-actions { display: flex; gap: 14px; flex-wrap: wrap; align-items: center; }
        .em-btn-primary {
          background: var(--gold);
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 600;
          padding: 14px 28px;
          border-radius: var(--radius);
          border: none;
          cursor: pointer;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: background 0.2s, transform 0.15s;
        }
        .em-btn-primary:hover { background: var(--gold-bright); transform: translateY(-1px); }
        .em-btn-ghost {
          background: transparent;
          color: rgba(255,255,255,0.85);
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 500;
          padding: 14px 24px;
          border-radius: var(--radius);
          border: 1px solid rgba(255,255,255,0.25);
          cursor: pointer;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: border-color 0.2s, color 0.2s;
        }
        .em-btn-ghost:hover { border-color: rgba(255,255,255,0.5); color: #fff; }

        /* ── STATS ── */
        .em-stats {
          background: var(--gold);
          padding: 40px 24px;
        }
        .em-stats-grid {
          max-width: 900px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 0;
        }
        .em-stat {
          text-align: center;
          padding: 16px 24px;
          border-right: 1px solid rgba(255,255,255,0.25);
        }
        .em-stat:last-child { border-right: none; }
        .em-stat-num {
          font-family: 'Playfair Display', serif;
          font-size: 36px;
          font-weight: 700;
          color: #fff;
          line-height: 1;
        }
        .em-stat-label { font-size: 13px; color: rgba(255,255,255,0.8); margin-top: 6px; font-weight: 400; }

        /* ── BENEFITS ── */
        .em-section { padding: 96px 24px; }
        .em-container { max-width: 1100px; margin: 0 auto; }
        .em-section-label {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 12px;
          display: block;
        }
        .em-section-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(28px, 4vw, 40px);
          font-weight: 700;
          color: var(--navy);
          line-height: 1.2;
          margin-bottom: 16px;
        }
        .em-section-sub {
          font-size: 17px;
          color: var(--text-muted);
          line-height: 1.7;
          max-width: 520px;
          margin-bottom: 56px;
          font-weight: 300;
        }
        .em-benefits-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
        }
        .em-benefit-card {
          background: var(--surface);
          border: 1px solid #e8ecf4;
          border-radius: 16px;
          padding: 32px;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .em-benefit-card:hover {
          border-color: var(--navy-mid);
          box-shadow: 0 8px 32px rgba(15,45,86,0.08);
        }
        .em-benefit-icon {
          width: 52px;
          height: 52px;
          background: var(--navy-light);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          color: var(--navy);
        }
        .em-benefit-icon svg { width: 24px; height: 24px; }
        .em-benefit-card.gold .em-benefit-icon { background: var(--gold-light); color: var(--gold); }
        .em-benefit-card h3 {
          font-size: 17px;
          font-weight: 600;
          color: var(--navy);
          margin-bottom: 10px;
        }
        .em-benefit-card p { font-size: 15px; color: var(--text-muted); line-height: 1.65; font-weight: 300; }

        /* ── HOW IT WORKS ── */
        .em-steps { background: var(--navy); padding: 96px 24px; }
        .em-steps .em-section-title { color: #fff; }
        .em-steps .em-section-label { color: var(--gold-bright); }
        .em-steps .em-section-sub { color: rgba(255,255,255,0.6); }
        .em-steps-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 32px;
        }
        .em-step {
          position: relative;
        }
        .em-step-num {
          font-family: 'Playfair Display', serif;
          font-size: 48px;
          font-weight: 700;
          color: rgba(201,149,42,0.25);
          line-height: 1;
          margin-bottom: 16px;
        }
        .em-step-line {
          position: absolute;
          top: 24px;
          left: calc(100% + 16px);
          right: -16px;
          height: 1px;
          background: rgba(201,149,42,0.2);
        }
        .em-step:last-child .em-step-line { display: none; }
        .em-step h3 { font-size: 17px; font-weight: 600; color: #fff; margin-bottom: 10px; }
        .em-step p { font-size: 14px; color: rgba(255,255,255,0.55); line-height: 1.65; font-weight: 300; }

        /* ── TESTIMONIALS ── */
        .em-testimonials { background: var(--surface); padding: 96px 24px; }
        .em-testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
        }
        .em-testimonial {
          background: #fff;
          border: 1px solid #e8ecf4;
          border-radius: 16px;
          padding: 32px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .em-quote-mark {
          font-family: 'Playfair Display', serif;
          font-size: 52px;
          color: var(--gold);
          line-height: 0.5;
          opacity: 0.6;
        }
        .em-testimonial p { font-size: 15px; color: #374151; line-height: 1.75; font-weight: 300; flex: 1; }
        .em-testimonial-author { display: flex; align-items: center; gap: 12px; }
        .em-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: var(--navy);
          color: #fff;
          font-size: 13px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .em-author-name { font-size: 14px; font-weight: 600; color: var(--navy); }
        .em-author-role { font-size: 12px; color: var(--text-muted); margin-top: 2px; }
        .em-stars { color: var(--gold); font-size: 13px; letter-spacing: 1px; }

        /* ── CTA ── */
        .em-cta {
          padding: 100px 24px;
          background: #fff;
          text-align: center;
        }
        .em-cta-box {
          max-width: 720px;
          margin: 0 auto;
          background: var(--navy);
          border-radius: 24px;
          padding: 64px 48px;
          position: relative;
          overflow: hidden;
        }
        .em-cta-box::before {
          content: '';
          position: absolute;
          width: 300px;
          height: 300px;
          background: rgba(201,149,42,0.1);
          border-radius: 50%;
          top: -100px;
          right: -80px;
        }
        .em-cta-box .em-section-label { color: var(--gold-bright); text-align: center; display: block; }
        .em-cta-box h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(26px, 4vw, 38px);
          font-weight: 700;
          color: #fff;
          margin-bottom: 16px;
          line-height: 1.2;
          position: relative;
        }
        .em-cta-box p {
          font-size: 16px;
          color: rgba(255,255,255,0.65);
          line-height: 1.7;
          margin-bottom: 36px;
          font-weight: 300;
          position: relative;
        }
        .em-cta-actions { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; position: relative; }

        @media (max-width: 640px) {
          .em-hero { padding: 72px 20px 88px; }
          .em-cta-box { padding: 48px 28px; }
          .em-stat { border-right: none; border-bottom: 1px solid rgba(255,255,255,0.2); }
          .em-stat:last-child { border-bottom: none; }
          .em-step-line { display: none; }
        }
      `}</style>

      {/* Hero */}
      <section className="em-hero" id="inicio">
        <div className="em-hero-geo" aria-hidden="true" />
        <div className="em-hero-inner">
          <div className="em-hero-badge">
            <span aria-hidden="true" />
            Mentoría de Inglés Online
          </div>
          <h1>
            Domina el Inglés con<br />
            <em>Mentores Expertos</em>
          </h1>
          <p>
            Clases 1:1 personalizadas con profesores certificados. Aprende a tu ritmo y alcanza la fluidez que necesitas para tu carrera.
          </p>
          <div className="em-hero-actions">
            {isAuthenticated ? (
              <Link to={getDashboardPath()} className="em-btn-primary">
                Ir al Panel
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            ) : (
              <>
                <Link to="/register" className="em-btn-primary">
                  Comenzar Gratis
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <button onClick={() => scrollTo('pasos')} className="em-btn-ghost">
                  Cómo funciona
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="em-stats">
        <div className="em-stats-grid">
          {[
            { num: 500, suffix: '+', label: 'Estudiantes activos' },
            { num: 40, suffix: '+', label: 'Profesores certificados' },
            { num: 95, suffix: '%', label: 'Tasa de satisfacción' },
            { num: 4, suffix: ' meses', label: 'Promedio hasta fluidez' },
          ].map((s) => (
            <div className="em-stat" key={s.label}>
              <div className="em-stat-num">
                <AnimatedCounter target={s.num} suffix={s.suffix} />
              </div>
              <div className="em-stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits */}
      <section className="em-section">
        <div className="em-container">
          <span className="em-section-label">¿Por qué elegirnos?</span>
          <h2 className="em-section-title">Todo lo que necesitas<br />para aprender inglés</h2>
          <p className="em-section-sub">
            Una experiencia de aprendizaje diseñada para resultados reales, con acompañamiento profesional en cada paso.
          </p>
          <div className="em-benefits-grid">
            {benefits.map((b) => (
              <div key={b.title} className={`em-benefit-card ${b.accent === 'gold' ? 'gold' : ''}`}>
                <div className="em-benefit-icon" aria-hidden="true">{b.icon}</div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="em-steps" id="pasos">
        <div className="em-container">
          <span className="em-section-label">Proceso</span>
          <h2 className="em-section-title">Cómo Funciona</h2>
          <p className="em-section-sub">
            Empieza en minutos. Sin complicaciones, sin contratos.
          </p>
          <div className="em-steps-grid">
            {steps.map((s, i) => (
              <div className="em-step" key={s.num}>
                {i < steps.length - 1 && <div className="em-step-line" aria-hidden="true" />}
                <div className="em-step-num">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="em-testimonials">
        <div className="em-container">
          <span className="em-section-label">Testimonios</span>
          <h2 className="em-section-title">Lo que dicen<br />nuestros estudiantes</h2>
          <p className="em-section-sub em-section-sub" style={{ marginBottom: 48 }}>
            Historias reales de personas que transformaron su inglés con EnglishMentor.
          </p>
          <div className="em-testimonials-grid">
            {testimonials.map((t) => (
              <div className="em-testimonial" key={t.name}>
                <div className="em-quote-mark" aria-hidden="true">"</div>
                <p>{t.quote}</p>
                <div className="em-testimonial-author">
                  <div className="em-avatar" aria-label={t.name}>{t.initials}</div>
                  <div>
                    <div className="em-author-name">{t.name}</div>
                    <div className="em-author-role">{t.role}</div>
                    <div className="em-stars" aria-label="5 estrellas">★★★★★</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="em-cta">
        <div className="em-cta-box">
          <span className="em-section-label" style={{ marginBottom: 16 }}>Únete hoy</span>
          <h2>Transforma tu futuro<br />con el inglés</h2>
          <p>
            Crea tu cuenta gratis, elige a tu profesor y agenda tu primera sesión hoy. Sin tarjeta de crédito requerida.
          </p>
          <div className="em-cta-actions">
            {isAuthenticated ? (
              <Link to={getDashboardPath()} className="em-btn-primary">
                Ir al Panel
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            ) : (
              <>
                <Link to="/register" className="em-btn-primary">
                  Crear Cuenta Gratis
                </Link>
                <Link to="/login" className="em-btn-ghost">
                  Ya tengo cuenta
                </Link>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}