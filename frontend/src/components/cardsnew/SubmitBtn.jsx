import { useState } from 'react';
import { C } from './constants';

export default function SubmitBtn({ loading }) {
    const [hov, setHov] = useState(false);

    return (
        <button
            type="submit"
            disabled={loading}
            onMouseEnter={() => setHov(true)}
            onMouseLeave={() => setHov(false)}
            style={{
                flex: 1,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                padding: '0.9rem 1.5rem', borderRadius: '0.375rem', border: 'none',
                cursor: loading ? 'not-allowed' : 'pointer',
                background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryC} 100%)`,
                color: C.onPrimary,
                fontSize: '0.7rem', fontFamily: 'Manrope, sans-serif', fontWeight: 800,
                textTransform: 'uppercase', letterSpacing: '0.15em',
                boxShadow: hov && !loading ? `0 12px 30px -6px ${C.primaryC}50` : `0 6px 20px -6px ${C.primaryC}30`,
                transform: hov && !loading ? 'translateY(-1px)' : 'none',
                opacity: loading ? 0.7 : 1,
                transition: 'all 0.2s',
            }}
        >
            {loading ? (
                <div style={{ width: '1rem', height: '1rem', border: `2px solid ${C.onPrimary}30`, borderTopColor: C.onPrimary, borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
            ) : (
                <>
                    <span className="material-symbols-outlined" style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}>add_card</span>
                    Emitir Tarjeta
                </>
            )}
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </button>
    );
}