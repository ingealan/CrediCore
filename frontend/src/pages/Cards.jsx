import { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { getCards, deleteCard } from '../services/cardService';
import { useUIStore } from '../store/uiStore';
import { useIsMobile } from '../hooks/useIsMobile';
import Sidebar from '../components/layout/Sidebar';
import CardWidget from '../components/cards/CardWidget';
import MobileFilterBar from '../components/cards/MobileFilterBar';
import FilterSidebar from '../components/cards/FilterSidebar';
import AddCardSlot from '../components/cards/AddCardSlot';
import EmptyState from '../components/cards/EmptyState';
import PagBtn from '../components/cards/PagBtn';

const STATUS = { all: 'Todas', active: 'Activas', expiring: 'Por Vencer', expired: 'Expiradas' };

export default function Cards() {
    const { sidebarCollapsed } = useUIStore();
    const navigate = useNavigate();
    const isMobile = useIsMobile(768);

    const [cards, setCards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [filtersOpen, setFiltersOpen] = useState(false);
    const [page, setPage] = useState(1);
    const [limit] = useState(12);
    const [total, setTotal] = useState(0);
    const [deletingId, setDeletingId] = useState(null);

    // Debounce para no disparar peticiones en cada keystroke
    useEffect(() => {
        const handler = setTimeout(() => setDebouncedSearch(search), 400);
        return () => clearTimeout(handler);
    }, [search]);

    const fetchCards = useCallback(async () => {
        setLoading(true);
        try {
            const reqStatus = statusFilter !== 'all' ? statusFilter : undefined;
            const res = await getCards({ page, limit, search: debouncedSearch, status: reqStatus });
            setCards(res.data.cards || []);
            setTotal(res.data.total || 0);
        } catch {
            toast.error('Error cargando tarjetas');
        } finally {
            setLoading(false);
        }
    }, [page, limit, debouncedSearch, statusFilter]);

    // Resetear página al cambiar filtros
    useEffect(() => {
        if (page !== 1) setPage(1);
    }, [debouncedSearch, statusFilter]);

    useEffect(() => { fetchCards(); }, [fetchCards]);

    const handleDelete = async (card) => {
        if (!window.confirm(`¿Eliminar "${card.name}"?`)) return;
        setDeletingId(card.cardId);
        try {
            await deleteCard(card.cardId);
            toast.success('Tarjeta eliminada');
            fetchCards();
        } catch {
            toast.error('Error al eliminar');
        } finally {
            setDeletingId(null);
        }
    };

    const handleClearFilters = () => {
        setSearch('');
        setStatusFilter('all');
        setPage(1);
        setFiltersOpen(false);
    };

    const totalPages = Math.ceil(total / limit) || 1;
    const startCount = total === 0 ? 0 : (page - 1) * limit + 1;
    const endCount = Math.min(page * limit, total);
    const mainMarginLeft = isMobile ? 0 : (sidebarCollapsed ? '4.5rem' : '16rem');

    return (
        <div className="dashboard-layout" style={{ marginLeft: mainMarginLeft }}>
            <Sidebar />

            <main className={`dashboard-main${isMobile ? ' dashboard-main--mobile' : ''}`}>

                {/* Header */}
                <div className="cards-page-header">
                    <div>
                        <h2 className={`dashboard-title${isMobile ? ' dashboard-title--mobile' : ''}`}>
                            Mis Tarjetas
                        </h2>
                        <p className="dashboard-subtitle">Gestiona y monitorea tus credenciales</p>
                    </div>
                    <Link
                        to="/cards/new"
                        className={`btn-register btn-register--lg${isMobile ? ' btn-register--sm' : ''}`}
                    >
                        <span className="material-symbols-outlined" style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}>
                            add_card
                        </span>
                        {isMobile ? 'Nueva' : 'Emitir Nueva Tarjeta'}
                    </Link>
                </div>

                {/* Filtros mobile */}
                {isMobile && (
                    <MobileFilterBar
                        statusFilter={statusFilter} setStatusFilter={setStatusFilter}
                        search={search} setSearch={setSearch}
                        filtersOpen={filtersOpen} setFiltersOpen={setFiltersOpen}
                    />
                )}

                {/* Body: sidebar filtros + grid */}
                <div className={`cards-body${isMobile ? ' cards-body--mobile' : ''}`}>

                    {!isMobile && (
                        <FilterSidebar
                            statusFilter={statusFilter} setStatusFilter={setStatusFilter}
                            search={search} setSearch={setSearch}
                            onClear={handleClearFilters}
                        />
                    )}

                    <div className="cards-grid-area">

                        {/* Toolbar / contador */}
                        <div className="cards-toolbar">
                            <p className="cards-toolbar__count">
                                {loading
                                    ? 'Cargando...'
                                    : `Mostrando tarjetas del ${startCount} al ${endCount} de un total de ${total}${statusFilter !== 'all' ? ` · ${STATUS[statusFilter]}` : ''}`
                                }
                            </p>
                            <div className="cards-toolbar__pag">
                                {page > 1 && <PagBtn onClick={() => setPage(p => p - 1)} icon="chevron_left" label="Anterior" />}
                                {page < totalPages && <PagBtn onClick={() => setPage(p => p + 1)} icon="chevron_right" label="Siguiente" right />}
                            </div>
                        </div>

                        {/* Contenido */}
                        {loading ? (
                            <div className="cards-loading">
                                <div className="cards-spinner" />
                                <p className="cards-loading__text">Cargando tarjetas...</p>
                                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                            </div>
                        ) : cards.length === 0 ? (
                            <EmptyState
                                search={search}
                                statusFilter={statusFilter}
                                onClear={handleClearFilters}
                            />
                        ) : (
                            <div className={`cards-grid${isMobile ? ' cards-grid--mobile' : ''}`}>
                                {cards.map(card => (
                                    <CardWidget
                                        key={card.cardId}
                                        card={card}
                                        onEdit={() => navigate(`/cards/edit/${card.cardId}`)}
                                        onDelete={() => handleDelete(card)}
                                        deleting={deletingId === card.cardId}
                                    />
                                ))}
                                {cards.length < limit && (
                                    <AddCardSlot onClick={() => navigate('/cards/new')} />
                                )}
                            </div>
                        )}

                        {/* Paginación footer */}
                        {!loading && totalPages > 1 && (
                            <div className="pagination-footer">
                                <p className="pagination-footer__info">
                                    Página {page} de {totalPages} · {total} tarjetas
                                </p>
                                <div className="cards-toolbar__pag">
                                    <PagBtn onClick={() => setPage(p => p - 1)} icon="chevron_left" label="Anterior" disabled={page === 1} />
                                    <PagBtn onClick={() => setPage(p => p + 1)} icon="chevron_right" label="Siguiente" right disabled={page === totalPages} />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* FAB mobile */}
            <button
                onClick={() => navigate('/cards/new')}
                title="Nueva Tarjeta"
                className={`fab${isMobile ? ' fab--mobile' : ''}`}
            >
                <span className="material-symbols-outlined" style={{ fontSize: '28px', fontVariationSettings: "'FILL' 1" }}>
                    add_card
                </span>
            </button>
        </div>
    );
}