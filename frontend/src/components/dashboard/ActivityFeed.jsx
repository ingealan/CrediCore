import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const C = {
    surface: '#131b2e', outline: '#424754',
    primary: '#adc6ff', onSurface: '#dbe2fd', onSurfaceV: '#c2c6d6',
};

function relTime(date) {
    const diff = (Date.now() - new Date(date)) / 1000;
    if (diff < 60) return 'hace un momento';
    if (diff < 3600) return `hace ${Math.floor(diff / 60)} min`;
    if (diff < 86400) return `hace ${Math.floor(diff / 3600)} h`;
    return format(new Date(date), 'd MMM', { locale: es });
}

export default function ActivityFeed({ cards, loading }) {
    const recent = [...cards]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);

    return (
        <div style={{
            backgroundColor: C.surface,
            border: `1px solid ${C.outline}20`,
            borderRadius: '0.875rem',
            padding: '1.375rem',
            animation: 'slideUp 0.4s ease both',
            animationDelay: '350ms',
        }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <div style={{ width: '1.75rem', height: '1.75rem', borderRadius: '0.4rem', backgroundColor: `${C.primary}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '15px', color: C.primary }}>history</span>
                </div>
                <p style={{ margin: 0, fontSize: '0.68rem', fontWeight: 700, fontFamily: 'Manrope, sans-serif', color: C.onSurfaceV, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                    Actividad Reciente
                </p>
            </div>

            {/* Content */}
            {loading ? (
                <div style={{ padding: '2rem 0', textAlign: 'center' }}>
                    <p style={{ color: C.outline, fontSize: '0.8rem' }}>Cargando...</p>
                </div>
            ) : recent.length === 0 ? (
                <div style={{ padding: '2rem 0', textAlign: 'center' }}>
                    <p style={{ color: C.onSurfaceV, fontSize: '0.8rem', opacity: 0.5 }}>Sin actividad registrada</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    {recent.map((c, i) => (
                        <div key={c.cardId} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.6rem 0', borderBottom: i < recent.length - 1 ? `1px solid ${C.outline}12` : 'none' }}>
                            <div style={{ width: '2rem', height: '2rem', borderRadius: '0.4rem', flexShrink: 0, backgroundColor: `${C.primary}12`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                                {c.logoUrl
                                    ? <img src={c.logoUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} onError={e => e.target.style.display = 'none'} />
                                    : <span className="material-symbols-outlined" style={{ fontSize: '14px', color: C.primary }}>credit_card</span>
                                }
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <p style={{ margin: 0, fontSize: '0.78rem', fontWeight: 700, color: C.onSurface, fontFamily: 'Manrope, sans-serif', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    {c.name}
                                </p>
                                <p style={{ margin: 0, fontSize: '0.67rem', color: C.onSurfaceV, opacity: 0.5 }}>
                                    #{c.cardId?.slice(-6)} · C.I. {c.ownerCedula}
                                </p>
                            </div>
                            <div style={{ textAlign: 'right', flexShrink: 0 }}>
                                <p style={{ margin: 0, fontSize: '0.67rem', color: C.onSurfaceV, opacity: 0.5, whiteSpace: 'nowrap' }}>
                                    {c.createdAt ? relTime(c.createdAt) : 'N/A'}
                                </p>
                                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', marginTop: '0.15rem', fontSize: '0.58rem', fontWeight: 700, color: C.primary, backgroundColor: `${C.primary}12`, padding: '0.1rem 0.4rem', borderRadius: '9999px' }}>
                                    <span className="material-symbols-outlined" style={{ fontSize: '9px' }}>add_circle</span>
                                    Registrada
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div style={{ marginTop: '1rem', paddingTop: '0.875rem', borderTop: `1px solid ${C.outline}15` }}>
                <Link to="/cards" style={{ fontSize: '0.73rem', color: C.primary, textDecoration: 'none', fontWeight: 700, fontFamily: 'Manrope, sans-serif', opacity: 0.8 }}>
                    Ir al módulo completo →
                </Link>
            </div>
        </div>
    );
}