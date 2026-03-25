const C = {
    surface: '#131b2e', outline: '#424754',
    onSurface: '#dbe2fd', onSurfaceV: '#c2c6d6',
    success: '#b5ead7', error: '#ffb4ab',
};

export default function KpiCard({ icon, label, value, sub, accent, trend, loading, delay }) {
    return (
        <div style={{
            backgroundColor: C.surface,
            border: `1px solid ${C.outline}20`,
            borderRadius: '0.875rem',
            padding: '1.25rem 1.375rem',
            display: 'flex', flexDirection: 'column', gap: '0.5rem',
            position: 'relative', overflow: 'hidden',
            animation: `slideUp 0.4s ease both`,
            animationDelay: `${delay}ms`,
        }}>
            <div style={{ position: 'absolute', top: 0, right: 0, width: '6rem', height: '6rem', background: `radial-gradient(circle at top right, ${accent}18, transparent 70%)`, pointerEvents: 'none' }} />

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ width: '2.25rem', height: '2.25rem', borderRadius: '0.5rem', backgroundColor: `${accent}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '18px', color: accent }}>{icon}</span>
                </div>
                {trend !== undefined && !loading && (
                    <span style={{
                        fontSize: '0.68rem', fontWeight: 700, fontFamily: 'Manrope, sans-serif',
                        color: trend >= 0 ? C.success : C.error,
                        backgroundColor: trend >= 0 ? `${C.success}15` : `${C.error}15`,
                        padding: '0.15rem 0.5rem', borderRadius: '9999px',
                    }}>
                        {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)} este mes
                    </span>
                )}
            </div>

            <p style={{ margin: 0, fontSize: '0.68rem', color: C.onSurfaceV, fontFamily: 'Manrope, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                {label}
            </p>
            <p style={{ margin: 0, fontSize: '2rem', fontWeight: 900, fontFamily: 'Manrope, sans-serif', color: loading ? C.outline : C.onSurface, lineHeight: 1 }}>
                {loading ? '—' : value}
            </p>
            {sub && (
                <p style={{ margin: 0, fontSize: '0.73rem', color: C.onSurfaceV, opacity: 0.65 }}>
                    {loading ? '' : sub}
                </p>
            )}
        </div>
    );
}