const STATUS = { all: 'Todas', active: 'Activas', expiring: 'Por Vencer', expired: 'Expiradas' };

export default function FilterSidebar({ statusFilter, setStatusFilter, search, setSearch, onClear }) {
    return (
        <div className="filter-sidebar">
            <div>
                <p className="filter-sidebar__section-label">Búsqueda</p>
                <div className="search-wrapper">
                    <span className="material-symbols-outlined search-icon">search</span>
                    <input
                        className="search-input"
                        style={{ width: '100%', backgroundColor: 'var(--color-surface-container-lowest)' }}
                        placeholder="Nombre de tarjeta..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>
            </div>
            <div>
                <p className="filter-sidebar__section-label">Estatus</p>
                <div className="filter-sidebar__status-list">
                    {Object.entries(STATUS).map(([key, label]) => (
                        <button
                            key={key}
                            onClick={() => setStatusFilter(key)}
                            className={`filter-sidebar__status-btn${statusFilter === key ? ' filter-sidebar__status-btn--active' : ''}`}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>
            <button onClick={onClear} className="filter-sidebar__clear-btn">
                Limpiar Filtros
            </button>
        </div>
    );
}