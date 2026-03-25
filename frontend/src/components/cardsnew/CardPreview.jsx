import { addYears, format, isValid, parseISO } from 'date-fns';
import { C } from './constants';

export default function CardPreview({ name, logoUrl, releaseDate }) {
    const expDate = releaseDate && isValid(parseISO(releaseDate))
        ? addYears(parseISO(releaseDate), 4)
        : addYears(new Date(), 4);
    const expMMYY = format(expDate, 'MM/yy');

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '2rem', padding: '3rem', position: 'relative' }}>
            {/* Ambient glows */}
            <div style={{ position: 'absolute', top: '-4rem', right: '-4rem', width: '20rem', height: '20rem', borderRadius: '50%', backgroundColor: `${C.primary}08`, filter: 'blur(80px)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: '-4rem', left: '-4rem', width: '20rem', height: '20rem', borderRadius: '50%', backgroundColor: `${C.surfaceBright}30`, filter: 'blur(80px)', pointerEvents: 'none' }} />

            {/* Card */}
            <div style={{ width: '100%', maxWidth: '28rem', aspectRatio: '1.586 / 1', borderRadius: '1.25rem', padding: '2.25rem', background: `linear-gradient(110deg, ${C.surfaceC} 0%, ${C.surfaceBright} 45%, #2a3550 55%, ${C.surfaceC} 100%)`, border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 50px 100px -20px rgba(0,0,0,0.6)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.03) 50%, transparent 100%)', pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', backgroundColor: 'rgba(255,255,255,0.08)' }} />

                {/* Top row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                        <p style={{ fontSize: '0.55rem', fontFamily: 'Manrope, sans-serif', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.35em', color: `${C.onSurface}50`, marginBottom: '0.3rem' }}>Sovereign Ledger</p>
                        <p style={{ fontSize: '0.75rem', fontFamily: 'Manrope, sans-serif', fontWeight: 800, textTransform: 'uppercase', color: C.primary }}>{name || 'Nueva Tarjeta'}</p>
                    </div>
                    <div style={{ width: '3.5rem', height: '2.5rem', borderRadius: '0.375rem', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                        {logoUrl
                            ? <img src={logoUrl} alt="logo" style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '3px' }} onError={e => e.target.style.display = 'none'} />
                            : <span className="material-symbols-outlined" style={{ fontSize: '20px', color: `${C.onSurfaceV}60` }}>credit_card</span>
                        }
                    </div>
                </div>

                {/* Chip + NFC */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '3rem', height: '2.2rem', borderRadius: '0.3rem', background: 'linear-gradient(135deg, #b8860b 0%, #ffd700 40%, #b8860b 100%)', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ position: 'absolute', inset: 0, opacity: 0.3, backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 4px, rgba(0,0,0,0.15) 4px, rgba(0,0,0,0.15) 5px)' }} />
                    </div>
                    <span className="material-symbols-outlined" style={{ fontSize: '2.2rem', color: `${C.onSurface}30` }}>contactless</span>
                </div>

                {/* Bottom row */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 900, fontSize: '1.25rem', letterSpacing: '0.2em', color: C.onSurface }}>•••• •••• •••• 1234</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                        <div>
                            <p style={{ fontSize: '0.5rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.25em', color: `${C.onSurface}40`, marginBottom: '0.2rem' }}>Tarjeta</p>
                            <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: '0.75rem', textTransform: 'uppercase', color: C.onSurface }}>{name || '— — —'}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ fontSize: '0.5rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.25em', color: `${C.onSurface}40`, marginBottom: '0.2rem' }}>Expira</p>
                            <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: '0.9rem', color: C.onSurface }}>{expMMYY}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Info chips */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', width: '100%', maxWidth: '28rem' }}>
                {[{ icon: 'security', label: 'Seguridad', value: '256-bit HSM' }, { icon: 'verified', label: 'Emisión', value: 'Inmediata' }].map(p => (
                    <div key={p.label} style={{ backgroundColor: C.surfaceC, borderRadius: '0.375rem', padding: '0.875rem 1rem', display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                        <span className="material-symbols-outlined" style={{ fontSize: '18px', color: C.primary }}>{p.icon}</span>
                        <div>
                            <p style={{ fontSize: '0.55rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: `${C.onSurfaceV}70`, marginBottom: '0.1rem' }}>{p.label}</p>
                            <p style={{ fontSize: '0.75rem', fontWeight: 600, color: C.onSurface }}>{p.value}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}