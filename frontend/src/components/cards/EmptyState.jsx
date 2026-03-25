const STATUS_LABELS = { all: 'Todas', active: 'Activas', expiring: 'Por Vencer', expired: 'Expiradas' };

export default function EmptyState({ search, statusFilter, onClear }) {
    return (
        <div className="empty-state">
            <span className="material-symbols-outlined empty-state__icon">
                {search ? 'search_off' : 'credit_card_off'}
            </span>
            <p className="empty-state__title">
                {search
                    ? `Sin resultados para "${search}"`
                    : `Sin tarjetas ${STATUS_LABELS[statusFilter]?.toLowerCase()}`
                }
            </p>
            <p className="empty-state__sub">
                {search
                    ? 'Intenta con otro término.'
                    : 'Ajusta el filtro o registra una nueva tarjeta.'
                }
            </p>
            <button onClick={onClear} className="empty-state__btn">Limpiar filtros</button>
        </div>
    );
}