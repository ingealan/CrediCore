import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { addDays, isBefore, isAfter, startOfMonth, addMonths, format } from 'date-fns';
import { es } from 'date-fns/locale';
import toast from 'react-hot-toast';
import { getCards } from '../services/cardService';
import { useAuthStore } from '../store/authStore';
import { useUIStore } from '../store/uiStore';
import { useIsMobile } from '../hooks/useIsMobile';
import Sidebar from '../components/layout/Sidebar';
import KpiCard from '../components/dashboard/KpiCard';
import ExpirationChart from '../components/dashboard/ExpirationChart';
import AlertsPanel from '../components/dashboard/AlertsPanel';
import ActivityFeed from '../components/dashboard/ActivityFeed';

const C = {
    bg: '#0b1326', primary: '#adc6ff',
    onSurface: '#dbe2fd', onSurfaceV: '#c2c6d6',
    warn: '#f9c74f', error: '#ffb4ab', success: '#b5ead7',
};

const MESES_CORTO = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

function buildChart(cards) {
    const now = new Date();
    return Array.from({ length: 6 }, (_, i) => {
        const start = startOfMonth(addMonths(now, i));
        const end = startOfMonth(addMonths(now, i + 1));
        const count = cards.filter(c => {
            if (!c.expirationDate) return false;
            const d = new Date(c.expirationDate);
            return !isBefore(d, start) && isBefore(d, end);
        }).length;
        return { label: MESES_CORTO[start.getMonth()], count };
    });
}

export default function Dashboard() {
    const { user } = useAuthStore();
    const { sidebarCollapsed } = useUIStore();
    const navigate = useNavigate();
    const isMobile = useIsMobile(768);

    const [cards, setCards] = useState([]);
    const [loading, setLoading] = useState(true);

    const marginLeft = isMobile ? 0 : (sidebarCollapsed ? '4.5rem' : '16rem');

    useEffect(() => {
        (async () => {
            setLoading(true);
            try {
                const res = await getCards({ limit: 1000 });
                setCards(res.data.cards || []);
            } catch {
                toast.error('Error cargando datos');
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const now = new Date();
    const thisMonthStart = startOfMonth(now);
    const total = cards.length;
    const expired = cards.filter(c => c.expirationDate && isBefore(new Date(c.expirationDate), now)).length;
    const expiring30 = cards.filter(c => {
        if (!c.expirationDate) return false;
        const d = new Date(c.expirationDate);
        return !isBefore(d, now) && isBefore(d, addDays(now, 30));
    }).length;
    const thisMonth = cards.filter(c => c.createdAt && isAfter(new Date(c.createdAt), thisMonthStart)).length;
    const chartData = buildChart(cards);

    const hora = now.getHours();
    const saludo = hora < 12 ? 'Buenos días' : hora < 19 ? 'Buenas tardes' : 'Buenas noches';

    return (
        <>
            <style>{`@keyframes slideUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }`}</style>

            <div className="dashboard-layout" style={{ marginLeft }}>
                <Sidebar />

                <main className={`dashboard-main${isMobile ? ' dashboard-main--mobile' : ''}`}>

                    {/* ── Header ── */}
                    <div style={{ display: 'flex', alignItems: isMobile ? 'flex-start' : 'center', justifyContent: 'space-between', flexDirection: isMobile ? 'column' : 'row', gap: '1rem', marginBottom: '1.75rem', animation: 'slideUp 0.35s ease both' }}>
                        <div>
                            <p style={{ margin: 0, fontSize: '0.68rem', fontWeight: 700, color: C.onSurfaceV, textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'Manrope, sans-serif', opacity: 0.55 }}>
                                {format(now, "EEEE d 'de' MMMM, yyyy", { locale: es })}
                            </p>
                            <h2 style={{ margin: '0.2rem 0 0', fontSize: isMobile ? '1.5rem' : '1.875rem', fontWeight: 900, color: C.onSurface, fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.03em' }}>
                                {saludo}, <span style={{ color: C.primary }}>{user?.name?.split(' ')[0] || 'Usuario'}</span>
                            </h2>
                            <p style={{ margin: '0.25rem 0 0', fontSize: '0.8rem', color: C.onSurfaceV, opacity: 0.55 }}>
                                {total > 0
                                    ? `${total} credencial${total > 1 ? 'es' : ''} en el sistema · ${total - expired} vigente${total - expired !== 1 ? 's' : ''}`
                                    : 'No hay tarjetas registradas aún.'
                                }
                            </p>
                        </div>
                        <div style={{ display: 'flex', gap: '0.625rem', flexShrink: 0 }}>
                            <Link to="/ai-assistant"
                                style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.55rem 1rem', borderRadius: '0.5rem', backgroundColor: `${C.primary}12`, border: `1px solid ${C.primary}25`, color: C.primary, textDecoration: 'none', fontSize: '0.78rem', fontWeight: 700, fontFamily: 'Manrope, sans-serif', transition: 'background-color 0.15s' }}
                                onMouseEnter={e => e.currentTarget.style.backgroundColor = `${C.primary}22`}
                                onMouseLeave={e => e.currentTarget.style.backgroundColor = `${C.primary}12`}
                            >
                                <span className="material-symbols-outlined" style={{ fontSize: '15px' }}>smart_toy</span>
                                {!isMobile && 'Consultar ARIA'}
                            </Link>
                            <Link to="/cards/new"
                                style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.55rem 1rem', borderRadius: '0.5rem', backgroundColor: C.primary, color: C.bg, textDecoration: 'none', fontSize: '0.78rem', fontWeight: 800, fontFamily: 'Manrope, sans-serif', transition: 'opacity 0.15s' }}
                                onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                            >
                                <span className="material-symbols-outlined" style={{ fontSize: '15px', fontVariationSettings: "'FILL' 1" }}>add_card</span>
                                {!isMobile && 'Nueva Tarjeta'}
                            </Link>
                        </div>
                    </div>

                    {/* ── KPIs ── */}
                    <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: '0.875rem', marginBottom: '1rem' }}>
                        <KpiCard icon="credit_card" label="Total Tarjetas" value={total} accent={C.primary} sub={`${total - expired} vigentes`} trend={thisMonth} loading={loading} delay={50} />
                        <KpiCard icon="event_upcoming" label="Por Vencer" value={expiring30} accent={C.warn} sub="en los próximos 30 días" loading={loading} delay={100} />
                        <KpiCard icon="event_busy" label="Vencidas" value={expired} accent={C.error} sub={expired > 0 ? 'Requieren renovación' : 'Sin vencidas'} loading={loading} delay={150} />
                        <KpiCard icon="add_circle" label="Registradas" value={thisMonth} accent={C.success} sub="este mes" loading={loading} delay={200} />
                    </div>

                    {/* ── Cuerpo ── */}
                    <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 300px', gap: '0.875rem', alignItems: 'start' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                            <ExpirationChart data={chartData} loading={loading} />
                            <ActivityFeed cards={cards} loading={loading} />
                        </div>
                        <AlertsPanel cards={cards} loading={loading} onEdit={id => navigate(`/cards/edit/${id}`)} />
                    </div>

                </main>

                <button onClick={() => navigate('/cards/new')} title="Nueva Tarjeta" className={`fab${isMobile ? ' fab--mobile' : ''}`}>
                    <span className="material-symbols-outlined" style={{ fontSize: '28px', fontVariationSettings: "'FILL' 1" }}>add_card</span>
                </button>
            </div>
        </>
    );
}