const QUICK_ACTIONS = [
    { icon: 'bar_chart', label: 'Resumen general del sistema' },
    { icon: 'event_upcoming', label: '¿Qué tarjetas vencen en 60 días?' },
    { icon: 'trending_up', label: 'Tendencias de registro últimos 6 meses' },
    { icon: 'manage_search', label: 'Actividad por usuario' },
];

export default function QuickActions({ isMobile, isLoading, onAction }) {
    return (
        <div
            className="ai-quick-actions"
            style={{
                flexWrap: isMobile ? 'nowrap' : 'wrap',
                overflowX: isMobile ? 'auto' : 'visible',
                justifyContent: isMobile ? 'flex-start' : 'center',
                gap: isMobile ? '0.5rem' : '1.5rem',
                marginTop: isMobile ? '0.625rem' : '0.875rem',
                paddingBottom: isMobile ? '0.25rem' : 0,
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
            }}
        >
            {QUICK_ACTIONS.map(action => (
                <button
                    key={action.label}
                    className="ai-quick-btn"
                    disabled={isLoading}
                    onClick={() => onAction(action.label)}
                    style={{ flexShrink: 0 }}
                >
                    <span className="material-symbols-outlined" style={{ fontSize: '13px' }}>
                        {action.icon}
                    </span>
                    {action.label}
                </button>
            ))}
        </div>
    );
}