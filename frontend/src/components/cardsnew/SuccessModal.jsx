import { format } from 'date-fns';
import { C } from './constants';

export default function SuccessModal({ card, onClose }) {
    return (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
            <div style={{ backgroundColor: C.surfaceC, borderRadius: '1rem', padding: '2.5rem', maxWidth: '26rem', width: '100%', border: `1px solid ${C.outlineV}30`, boxShadow: '0 40px 80px -20px rgba(0,0,0,0.8)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem', textAlign: 'center' }}>
                {/* Icon */}
                <div style={{ width: '3.5rem', height: '3.5rem', borderRadius: '50%', backgroundColor: `${C.primary}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '28px', color: C.primary, fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                </div>

                {/* Title */}
                <div>
                    <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 900, fontSize: '1.2rem', letterSpacing: '-0.03em', color: C.onSurface, margin: 0 }}>
                        Tarjeta Emitida
                    </h3>
                    <p style={{ fontSize: '0.8rem', color: C.onSurfaceV, marginTop: '0.5rem' }}>
                        La credencial ha sido registrada exitosamente.
                    </p>
                </div>

                {/* Detail rows */}
                <div style={{ width: '100%', backgroundColor: C.surfaceLow, borderRadius: '0.5rem', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {[
                        { label: 'ID', value: card?.cardId, mono: true },
                        { label: 'Nombre', value: card?.name },
                        { label: 'Cédula', value: card?.ownerCedula, mono: true },
                        { label: 'Liberación', value: card?.releaseDate ? format(new Date(card.releaseDate), 'dd/MM/yyyy') : '—' },
                        { label: 'Caducidad', value: card?.expirationDate ? format(new Date(card.expirationDate), 'dd/MM/yyyy') : '—' },
                    ].map(r => (
                        <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: '0.65rem', color: `${C.onSurfaceV}70`, textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>
                                {r.label}
                            </span>
                            <span style={{ fontSize: '0.8rem', color: C.onSurface, fontFamily: r.mono ? 'monospace' : 'inherit', fontWeight: 600 }}>
                                {r.value || '—'}
                            </span>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <button
                    onClick={onClose}
                    style={{ width: '100%', padding: '0.85rem', borderRadius: '0.375rem', border: 'none', cursor: 'pointer', background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryC} 100%)`, color: C.onPrimary, fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em' }}
                >
                    Ver Tarjetas
                </button>
            </div>
        </div>
    );
}