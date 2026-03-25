import { C } from './constants';

export default function Field({ label, error, required, hint, children }) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.6rem', fontWeight: 700, fontFamily: 'Manrope, sans-serif', textTransform: 'uppercase', letterSpacing: '0.18em', color: C.onSurfaceV }}>
                {label} {required && <span style={{ color: C.primary }}>*</span>}
            </label>
            {children}
            {hint && !error && (
                <p style={{ fontSize: '0.65rem', color: `${C.onSurfaceV}60`, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '12px' }}>auto_awesome</span>
                    {hint}
                </p>
            )}
            {error && (
                <p style={{ fontSize: '0.7rem', color: C.error, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '13px' }}>error</span>
                    {error}
                </p>
            )}
        </div>
    );
}