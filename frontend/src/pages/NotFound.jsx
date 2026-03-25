import { Link } from 'react-router-dom';

const C = {
  bg: '#0b1326',
  primary: '#adc6ff',
  primaryC: '#4d8eff',
  onSurface: '#dbe2fd',
  onSurfaceV: '#c2c6d6',
  surfaceC: '#171f33',
  error: '#ffb4ab',
  outlineV: '#424754',
};

export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: C.bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Inter, sans-serif',
      padding: '1.5rem',
    }}>
      <div style={{ textAlign: 'center', maxWidth: '28rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2.5rem' }}>

        {/* Icon con glow */}
        <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{
            position: 'absolute',
            width: '10rem', height: '10rem', borderRadius: '50%',
            backgroundColor: `${C.error}15`,
            filter: 'blur(40px)',
            pointerEvents: 'none',
          }} />
          <span
            className="material-symbols-outlined"
            style={{
              fontSize: '6rem',
              color: C.error,
              position: 'relative',
              fontVariationSettings: "'FILL' 0, 'wght' 200, 'GRAD' 0, 'opsz' 48",
            }}
          >
            gpp_bad
          </span>
        </div>

        {/* Text block */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
          <h1 style={{
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(4rem, 15vw, 6rem)',
            letterSpacing: '-0.06em',
            color: C.onSurface,
            margin: 0,
            lineHeight: 1,
          }}>
            404
          </h1>
          <h2 style={{
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 700,
            fontSize: 'clamp(1rem, 4vw, 1.35rem)',
            color: C.onSurface,
            margin: 0,
            letterSpacing: '-0.02em',
          }}>
            Acceso Restringido o No Encontrado
          </h2>
          <p style={{
            fontSize: '0.875rem',
            color: C.onSurfaceV,
            lineHeight: 1.7,
            margin: 0,
            maxWidth: '22rem',
          }}>
            La página que buscas no existe o fue movida por razones de seguridad.
            Verifica la URL e intenta nuevamente.
          </p>
        </div>

        {/* CTA */}
        <Link
          to="/dashboard"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.625rem',
            padding: '0.875rem 1.75rem',
            borderRadius: '0.5rem',
            textDecoration: 'none',
            backgroundColor: `${C.onSurface}08`,
            border: `1px solid ${C.outlineV}40`,
            color: C.onSurface,
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 700,
            fontSize: '0.875rem',
            transition: 'all 0.2s',
            letterSpacing: '-0.01em',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.backgroundColor = `${C.onSurface}12`;
            e.currentTarget.style.borderColor = `${C.outlineV}70`;
            e.currentTarget.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.backgroundColor = `${C.onSurface}08`;
            e.currentTarget.style.borderColor = `${C.outlineV}40`;
            e.currentTarget.style.transform = 'none';
          }}
        >
          <span
            className="material-symbols-outlined"
            style={{ fontSize: '20px', color: C.primary }}
          >
            home</span>
          Volver al Inicio
        </Link>

        {/* Footer hint */}
        <p style={{
          fontSize: '0.6rem',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.2em',
          color: `${C.onSurfaceV}40`,
          margin: 0,
        }}>
          CrediCore · The Sovereign Ledger
        </p>
      </div>
    </div>
  );
}