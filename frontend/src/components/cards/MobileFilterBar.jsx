const STATUS = { all: 'Todas', active: 'Activas', expiring: 'Por Vencer', expired: 'Expiradas' };

export default function MobileFilterBar({ statusFilter, setStatusFilter, search, setSearch, filtersOpen, setFiltersOpen }) {
    return (
        <div className="mobile-filters">
            <div className="mobile-filters__search-row">
                <div className="search-wrapper">
                    <span className="material-symbols-outlined search-icon">search</span>
                    <input
                        className="search-input"
                        style={{ width: '100%' }}
                        placeholder="Buscar tarjeta..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>
                <button
                    onClick={() => setFiltersOpen(v => !v)}
                    className={`mobile-filters__toggle${filtersOpen ? ' mobile-filters__toggle--active' : ''}`}
                >
                    <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>tune</span>
                    Filtros
                </button>
            </div>

            {filtersOpen && (
                <div className="mobile-filters__chips">
                    {Object.entries(STATUS).map(([key, label]) => (
                        <button
                            key={key}
                            onClick={() => setStatusFilter(key)}
                            className={`filter-chip${statusFilter === key ? ' filter-chip--active' : ''}`}
                        >
                            {label}
                        </button>
                    ))}
                    {(statusFilter !== 'all' || search) && (
                        <button
                            onClick={() => { setStatusFilter('all'); setSearch(''); }}
                            className="filter-chip filter-chip--clear"
                        >
                            × Limpiar
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}