const C = {
    surface: '#131b2e', outline: '#424754',
    primary: '#adc6ff', onSurfaceV: '#c2c6d6',
    error: '#ffb4ab', warn: '#f9c74f',
};

export default function ExpirationChart({ data, loading }) {
    const max = Math.max(...data.map(d => d.count), 1);

    return (
        <div style={{
            backgroundColor: C.surface,
            border: `1px solid ${C.outline}20`,
            borderRadius: '0.875rem',
            padding: '1.375rem',
            animation: 'slideUp 0.4s ease both',
            animationDelay: '200ms',
        }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                <div>
                    <p style={{ margin: 0, fontSize: '0.68rem', color: C.onSurfaceV, fontWeight: 700, fontFamily: 'Manrope, sans-serif', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                        Vencimientos próximos
                    </p>
                    <p style={{ margin: '0.2rem 0 0', fontSize: '0.75rem', color: C.onSurfaceV, opacity: 0.55 }}>
                        Distribución mensual — próximos 6 meses
                    </p>
                </div>
                <span className="material-symbols-outlined" style={{ fontSize: '18px', color: C.primary, opacity: 0.5 }}>bar_chart</span>
            </div>

            {loading ? (
                <div style={{ height: '7.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <p style={{ color: C.outline, fontSize: '0.8rem' }}>Cargando...</p>
                </div>
            ) : (
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem', height: '7.5rem' }}>
                    {data.map((d, i) => {
                        const pct = (d.count / max) * 100;
                        const col = d.count >= 3 ? C.error : d.count > 0 ? C.warn : C.outline;
                        return (
                            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem', height: '100%', justifyContent: 'flex-end' }}>
                                {d.count > 0 && (
                                    <span style={{ fontSize: '0.62rem', fontWeight: 800, color: col }}>{d.count}</span>
                                )}
                                <div style={{ width: '100%', height: `${Math.max(pct, 5)}%`, borderRadius: '4px 4px 0 0', backgroundColor: `${col}25`, border: `1px solid ${col}40`, transition: 'height 0.6s ease', position: 'relative', overflow: 'hidden' }}>
                                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: `${pct > 0 ? 100 : 0}%`, backgroundColor: col, opacity: 0.65, borderRadius: '4px 4px 0 0' }} />
                                </div>
                                <span style={{ fontSize: '0.6rem', color: C.onSurfaceV, opacity: 0.55, fontWeight: 700, fontFamily: 'Manrope, sans-serif' }}>
                                    {d.label}
                                </span>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}