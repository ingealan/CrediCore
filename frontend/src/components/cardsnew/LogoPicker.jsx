import { C, LOGO_SUGGESTIONS } from './constants';

export default function LogoPicker({ onSelect, currentUrl }) {
    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
            {LOGO_SUGGESTIONS.map(s => (
                <button
                    key={s.label}
                    type="button"
                    onClick={() => onSelect(s.url)}
                    title={s.label}
                    style={{
                        padding: '0.3rem 0.5rem', borderRadius: '0.375rem', cursor: 'pointer',
                        border: `1px solid ${currentUrl === s.url ? C.primary : C.outlineV + '40'}`,
                        backgroundColor: currentUrl === s.url ? `${C.primary}15` : C.surfaceLow,
                        display: 'flex', alignItems: 'center', gap: '0.4rem', transition: 'all 0.15s',
                    }}
                    onMouseEnter={e => { if (currentUrl !== s.url) e.currentTarget.style.borderColor = `${C.primary}60`; }}
                    onMouseLeave={e => { if (currentUrl !== s.url) e.currentTarget.style.borderColor = `${C.outlineV}40`; }}
                >
                    <img
                        src={s.url} alt={s.label}
                        style={{ width: '18px', height: '18px', objectFit: 'contain' }}
                        onError={e => e.target.style.display = 'none'}
                    />
                    <span style={{ fontSize: '0.65rem', color: currentUrl === s.url ? C.primary : C.onSurfaceV, fontWeight: 600 }}>
                        {s.label}
                    </span>
                </button>
            ))}
        </div>
    );
}