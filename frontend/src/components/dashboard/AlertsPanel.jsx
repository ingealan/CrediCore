import { Link } from 'react-router-dom';

const C = {
    surface: '#131b2e', outline: '#424754',
    primary: '#adc6ff', error: '#ffb4ab', warn: '#f9c74f',
    success: '#b5ead7', onSurface: '#dbe2fd', onSurfaceV: '#c2c6d6',
};

function daysLeft(date) {
    return Math.ceil((new Date(date) - new Date()) / 86400000);
}

export default function AlertsPanel({ cards, loading, onEdit }) {
    const critical = cards
        .filter(c => c.expirationDate && daysLeft(c.expirationDate) <= 15 && daysLeft(c.expirationDate) >= 0)
        .sort((a, b) => new Date(a.expirationDate) - new Date(b.expirationDate))
        .slice(0, 7);

    const expired = cards.filter(c => c.expirationDate && daysLeft(c.expirationDate) < 0).length;

    return (
        <div style={{
            backgroundColor: C.surface,
            border: `1px solid ${C.outline}20`,
            borderRadius: '0.875rem',
            padding: '1.375rem',
            display: 'flex', flexDirection: 'column',
            animation: 'slideUp 0.4s ease both',
            animationDelay: '300ms',
        }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: '1.75rem', height: '1.75rem', borderRadius: '0.4rem', backgroundColor: `${C.error}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span className="material-symbols-outlined" style={{ fontSize: '15px', color: C.error }}>warning</span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.68rem', fontWeight: 700, fontFamily: 'Manrope, sans-serif', color: C.onSurfaceV, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                        Alertas Críticas
                    </p>
                </div>
                {expired > 0 && (
                    <span style={{ fontSize: '0.65rem', fontWeight: 800, color: C.error, backgroundColor: `${C.error}15`, padding: '0.15rem 0.5rem', borderRadius: '9999px' }}>
                        {expired} vencida{expired > 1 ? 's' : ''}
                    </span>
                )}
            </div>

            {/* Content */}
            {loading ? (
                <div style={{ padding: '2rem 0', textAlign: 'center' }}>
                    <p style={{ color: C.outline, fontSize: '0.8rem' }}>Cargando...</p>
                </div>
            ) : critical.length === 0 ? (
                <div style={{ padding: '2rem 0', textAlign: 'center' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '2rem', color: C.success, opacity: 0.7 }}>verified</span>
                    <p style={{ margin: '0.5rem 0 0', fontSize: '0.8rem', color: C.onSurfaceV, opacity: 0.55 }}>
                        Sin alertas en los próximos 15 días
                    </p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {critical.map(c => {
                        const days = daysLeft(c.expirationDate);
                        const urgent = days <= 5;
                        return (
                            <div key={c.cardId} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.6rem 0.75rem', borderRadius: '0.5rem', backgroundColor: urgent ? `${C.error}08` : `${C.warn}08`, border: `1px solid ${urgent ? C.error : C.warn}20` }}>
                                <div style={{ width: '2rem', height: '2rem', borderRadius: '0.375rem', backgroundColor: urgent ? `${C.error}18` : `${C.warn}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    <span className="material-symbols-outlined" style={{ fontSize: '14px', color: urgent ? C.error : C.warn }}>
                                        {urgent ? 'schedule' : 'event'}
                                    </span>
                                </div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <p style={{ margin: 0, fontSize: '0.78rem', fontWeight: 700, color: C.onSurface, fontFamily: 'Manrope, sans-serif', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {c.name}
                                    </p>
                                    <p style={{ margin: 0, fontSize: '0.67rem', color: urgent ? C.error : C.warn, fontWeight: 600 }}>
                                        {days === 0 ? 'Vence hoy' : `${days} día${days !== 1 ? 's' : ''} restante${days !== 1 ? 's' : ''}`}
                                    </p>
                                </div>
                                <button
                                    onClick={() => onEdit(c.cardId)}
                                    title="Editar"
                                    style={{ flexShrink: 0, background: 'none', border: `1px solid ${C.outline}30`, borderRadius: '0.375rem', padding: '0.3rem 0.45rem', cursor: 'pointer', color: C.onSurfaceV, display: 'flex', alignItems: 'center', transition: 'all 0.15s' }}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = C.primary; e.currentTarget.style.color = C.primary; }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = `${C.outline}30`; e.currentTarget.style.color = C.onSurfaceV; }}
                                >
                                    <span className="material-symbols-outlined" style={{ fontSize: '13px' }}>edit</span>
                                </button>
                            </div>
                        );
                    })}
                </div>
            )}

            <div style={{ marginTop: '1rem', paddingTop: '0.875rem', borderTop: `1px solid ${C.outline}15` }}>
                <Link to="/cards" style={{ fontSize: '0.73rem', color: C.primary, textDecoration: 'none', fontWeight: 700, fontFamily: 'Manrope, sans-serif', opacity: 0.8 }}>
                    Ver todas las tarjetas →
                </Link>
            </div>
        </div>
    );
}