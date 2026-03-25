import { addYears, format, isValid, parseISO } from 'date-fns';
import { C } from './constants';

export default function MiniCardPreview({ name, logoUrl, releaseDate, onToggle }) {
    const expDate = releaseDate && isValid(parseISO(releaseDate))
        ? addYears(parseISO(releaseDate), 4)
        : addYears(new Date(), 4);
    const expMMYY = format(expDate, 'MM/yy');

    return (
        <div style={{ backgroundColor: C.surfaceContLow, borderRadius: '0.5rem', overflow: 'hidden', border: `1px solid ${C.primary}10` }}>
            {/* Toggle header */}
            <button
                onClick={onToggle}
                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.875rem 1rem', background: 'none', border: 'none', cursor: 'pointer', color: C.onSurfaceV }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '16px', color: C.primary }}>credit_card</span>
                    <span style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: C.primary }}>Vista previa</span>
                </div>
                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>expand_less</span>
            </button>

            {/* Mini card */}
            <div style={{ padding: '0 1rem 1rem' }}>
                <div style={{ aspectRatio: '1.586 / 1', borderRadius: '0.875rem', padding: '1.25rem 1.5rem', background: `linear-gradient(110deg, ${C.surfaceC} 0%, ${C.surfaceBright} 45%, #2a3550 55%, ${C.surfaceC} 100%)`, border: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: '0.7rem', textTransform: 'uppercase', color: C.primary }}>
                            {name || 'Nueva Tarjeta'}
                        </p>
                        <div style={{ width: '2.5rem', height: '1.75rem', borderRadius: '0.25rem', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.05)' }}>
                            {logoUrl
                                ? <img src={logoUrl} alt="logo" style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '2px' }} onError={e => e.target.style.display = 'none'} />
                                : <span className="material-symbols-outlined" style={{ fontSize: '14px', color: `${C.onSurfaceV}60` }}>credit_card</span>
                            }
                        </div>
                    </div>
                    <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 900, fontSize: '0.9rem', letterSpacing: '0.15em', color: C.onSurface }}>
                        •••• •••• •••• 1234
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: '0.65rem', fontWeight: 700, color: `${C.onSurface}60` }}>{name || '— — —'}</span>
                        <span style={{ fontSize: '0.65rem', fontWeight: 700, color: C.onSurface }}>{expMMYY}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}