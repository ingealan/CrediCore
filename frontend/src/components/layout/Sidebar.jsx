import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useUIStore } from '../../store/uiStore';
import { useIsMobile } from '../../hooks/useIsMobile';
import { useState, useEffect } from 'react';

const C = {
    surface: '#131b2e', surfaceC: '#171f33', primary: '#adc6ff',
    onSurfaceV: '#c2c6d6', outlineV: '#424754', error: '#ffb4ab', onSurface: '#dbe2fd',
    bg: '#0b1326',
};

const navItems = [
    { icon: 'dashboard', label: 'Resumen', to: '/dashboard' },
    { icon: 'credit_card', label: 'Tarjetas', to: '/cards' },
    { icon: 'add_card', label: 'Nueva Tarjeta', to: '/cards/new' },
    { icon: 'chat', label: 'Asistente IA', to: '/ai-assistant' },
];

/* ─── Modal de confirmación de logout (compartido) ────────────────── */
function LogoutModal({ name, onConfirm, onCancel }) {
    return (
        <div style={{
            position: 'fixed', inset: 0, zIndex: 200,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            backgroundColor: 'rgba(11,19,38,0.85)',
            backdropFilter: 'blur(6px)',
            padding: '1rem',
            animation: 'fadeIn 0.15s ease',
        }}>
            <style>{`@keyframes fadeIn{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:scale(1)}}`}</style>
            <div style={{
                backgroundColor: C.surface,
                border: `1px solid ${C.outlineV}33`,
                borderRadius: '1rem',
                padding: '1.75rem',
                maxWidth: '22rem',
                width: '100%',
                boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
            }}>
                {/* Ícono + título */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <div style={{
                        width: '2.5rem', height: '2.5rem', borderRadius: '0.625rem',
                        backgroundColor: `${C.error}15`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                    }}>
                        <span className="material-symbols-outlined" style={{ fontSize: '22px', color: C.error }}>logout</span>
                    </div>
                    <h3 style={{
                        margin: 0, fontFamily: 'Manrope, sans-serif',
                        fontWeight: 800, fontSize: '1rem', color: C.onSurface,
                    }}>
                        ¿Cerrar sesión?
                    </h3>
                </div>

                {/* Mensaje */}
                <p style={{
                    margin: '0 0 1.5rem', fontSize: '0.85rem',
                    color: C.onSurfaceV, lineHeight: 1.6,
                }}>
                    Se cerrará la sesión de <strong style={{ color: C.onSurface }}>{name}</strong>.
                    Tendrás que volver a iniciar sesión para acceder al sistema.
                </p>

                {/* Acciones */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.625rem' }}>
                    <button
                        onClick={onCancel}
                        style={{
                            padding: '0.55rem 1.1rem', borderRadius: '0.5rem',
                            background: 'none', border: `1px solid ${C.outlineV}44`,
                            cursor: 'pointer', fontFamily: 'Manrope, sans-serif',
                            fontWeight: 700, fontSize: '0.82rem', color: C.onSurfaceV,
                            transition: 'all 0.15s',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.backgroundColor = C.surfaceC; e.currentTarget.style.color = C.onSurface; }}
                        onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = C.onSurfaceV; }}
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={onConfirm}
                        style={{
                            padding: '0.55rem 1.1rem', borderRadius: '0.5rem',
                            background: `${C.error}18`, border: `1px solid ${C.error}30`,
                            cursor: 'pointer', fontFamily: 'Manrope, sans-serif',
                            fontWeight: 700, fontSize: '0.82rem', color: C.error,
                            transition: 'all 0.15s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.backgroundColor = `${C.error}28`}
                        onMouseLeave={e => e.currentTarget.style.backgroundColor = `${C.error}18`}
                    >
                        Sí, cerrar sesión
                    </button>
                </div>
            </div>
        </div>
    );
}

/* ─── Mobile: top navbar + drawer ─────────────────────────────────── */
function MobileNav({ user, onLogout }) {
    const [open, setOpen] = useState(false);
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const location = useLocation();

    useEffect(() => { setOpen(false); }, [location.pathname]);
    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [open]);

    return (
        <>
            {/* Top bar */}
            <header style={{
                position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
                height: '3.5rem', backgroundColor: C.bg,
                borderBottom: `1px solid ${C.outlineV}22`,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '0 1rem',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <img src="/favicon.ico" alt="CrediCore Logo" style={{ width: '1.5rem', height: '1.5rem', filter: 'drop-shadow(0 0 4px rgba(173,198,255,0.3))' }} />
                    <h1 style={{
                        fontFamily: 'Manrope, sans-serif', fontWeight: 900,
                        fontSize: '1rem', letterSpacing: '-0.05em',
                        color: C.primary, textTransform: 'uppercase', margin: 0,
                    }}>CrediCore</h1>
                </div>
                <button
                    onClick={() => setOpen(v => !v)}
                    aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
                    style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        color: C.onSurfaceV, padding: '0.4rem', borderRadius: '0.375rem',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'color 0.15s',
                    }}
                >
                    <span className="material-symbols-outlined" style={{ fontSize: '24px', color: open ? C.primary : C.onSurfaceV }}>
                        {open ? 'close' : 'menu'}
                    </span>
                </button>
            </header>

            {/* Overlay */}
            <div
                onClick={() => setOpen(false)}
                style={{
                    position: 'fixed', inset: 0, zIndex: 90,
                    backgroundColor: 'rgba(6,14,32,0.7)', backdropFilter: 'blur(4px)',
                    opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none',
                    transition: 'opacity 0.25s ease',
                }}
            />

            {/* Drawer */}
            <div style={{
                position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 95,
                backgroundColor: C.surface,
                borderTop: `1px solid ${C.outlineV}33`,
                borderRadius: '1.25rem 1.25rem 0 0',
                padding: '1.25rem 1rem calc(2rem + env(safe-area-inset-bottom, 0px))',
                transform: open ? 'translateY(0)' : 'translateY(100%)',
                transition: 'transform 0.3s cubic-bezier(0.32, 0.72, 0, 1)',
                boxShadow: '0 -20px 60px rgba(0,0,0,0.5)',
            }}>
                <div style={{ width: '2.5rem', height: '0.25rem', borderRadius: '9999px', backgroundColor: C.outlineV, margin: '0 auto 1.5rem' }} />

                {/* User info */}
                <div style={{
                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                    padding: '0.75rem 0.5rem 1.25rem',
                    borderBottom: `1px solid ${C.outlineV}22`, marginBottom: '0.75rem',
                }}>
                    <div style={{
                        width: '2.5rem', height: '2.5rem', borderRadius: '0.5rem',
                        backgroundColor: `${C.primary}18`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                        <span className="material-symbols-outlined" style={{ fontSize: '20px', color: C.primary }}>person</span>
                    </div>
                    <div>
                        <p style={{ fontSize: '0.875rem', fontWeight: 700, color: C.onSurface, margin: 0 }}>{user?.name}</p>
                        <p style={{ fontSize: '0.7rem', color: C.onSurfaceV, opacity: 0.6, margin: 0, textTransform: 'capitalize' }}>{user?.role}</p>
                    </div>
                </div>

                {/* Nav links */}
                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    {navItems.map(item => {
                        const active = location.pathname === item.to;
                        return (
                            <Link key={item.to} to={item.to} style={{
                                display: 'flex', alignItems: 'center', gap: '0.875rem',
                                padding: '0.85rem 0.75rem', borderRadius: '0.5rem',
                                textDecoration: 'none', fontFamily: 'Manrope, sans-serif',
                                fontWeight: 700, fontSize: '0.9rem',
                                color: active ? C.primary : C.onSurfaceV,
                                backgroundColor: active ? `${C.primary}12` : 'transparent',
                                transition: 'all 0.15s',
                            }}>
                                <span className="material-symbols-outlined" style={{ fontSize: '21px', flexShrink: 0, color: active ? C.primary : C.onSurfaceV }}>{item.icon}</span>
                                {item.label}
                                {active && (
                                    <span className="material-symbols-outlined" style={{ fontSize: '16px', marginLeft: 'auto', color: C.primary }}>chevron_right</span>
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Logout */}
                <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: `1px solid ${C.outlineV}22` }}>
                    <button
                        onClick={() => { setOpen(false); setShowLogoutModal(true); }}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '0.875rem',
                            padding: '0.85rem 0.75rem', borderRadius: '0.5rem', width: '100%',
                            background: 'none', border: 'none', cursor: 'pointer',
                            fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '0.9rem',
                            color: C.error, transition: 'background-color 0.15s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.backgroundColor = `${C.error}10`}
                        onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                        <span className="material-symbols-outlined" style={{ fontSize: '21px', flexShrink: 0 }}>logout</span>
                        Cerrar Sesión
                    </button>
                </div>
            </div>

            {/* Modal de confirmación */}
            {showLogoutModal && (
                <LogoutModal
                    name={user?.name}
                    onConfirm={onLogout}
                    onCancel={() => setShowLogoutModal(false)}
                />
            )}
        </>
    );
}

/* ─── Desktop: sidebar ─────────────────────────────────────────────── */
function DesktopSidebar({ user, onLogout }) {
    const { sidebarCollapsed, toggleSidebar } = useUIStore();
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const location = useLocation();
    const w = sidebarCollapsed ? '4.5rem' : '16rem';

    return (
        <>
            <aside style={{
                width: w, flexShrink: 0, position: 'fixed', top: 0, left: 0, height: '100vh',
                backgroundColor: C.surface, borderRight: `1px solid ${C.outlineV}22`,
                display: 'flex', flexDirection: 'column', zIndex: 50,
                transition: 'width 0.25s ease', overflow: 'hidden',
            }}>
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '1.5rem 0.75rem' }}>

                    {/* ── Logo (limpio, sin botón) ── */}
                    <div style={{
                        display: 'flex', alignItems: 'center',
                        justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
                        gap: '0.75rem',
                        padding: '0 0.25rem',
                        marginBottom: '2rem',
                        minHeight: '2.5rem',
                    }}>
                        <img
                            src="/favicon.ico"
                            alt="CrediCore Logo"
                            style={{
                                width: sidebarCollapsed ? '1.75rem' : '2rem',
                                height: sidebarCollapsed ? '1.75rem' : '2rem',
                                flexShrink: 0,
                                filter: 'drop-shadow(0 0 8px rgba(173,198,255,0.4))',
                                transition: 'width 0.25s, height 0.25s',
                            }}
                        />
                        {!sidebarCollapsed && (
                            <div style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}>
                                <h1 style={{
                                    fontFamily: 'Manrope, sans-serif', fontWeight: 900,
                                    fontSize: '1.1rem', letterSpacing: '-0.05em',
                                    color: C.primary, textTransform: 'uppercase', margin: 0,
                                }}>CrediCore</h1>
                                <p style={{
                                    fontSize: '0.55rem', color: C.onSurfaceV, opacity: 0.5,
                                    letterSpacing: '0.2em', textTransform: 'uppercase', margin: 0,
                                }}>The Sovereign Ledger</p>
                            </div>
                        )}
                    </div>

                    {/* ── Nav ── */}
                    <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                        {navItems.map(item => {
                            const active = location.pathname === item.to;
                            return (
                                <Link
                                    key={item.to} to={item.to}
                                    title={sidebarCollapsed ? item.label : ''}
                                    style={{
                                        display: 'flex', alignItems: 'center',
                                        gap: sidebarCollapsed ? 0 : '0.75rem',
                                        justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
                                        padding: '0.7rem', borderRadius: '0.25rem',
                                        textDecoration: 'none', fontFamily: 'Manrope, sans-serif',
                                        fontWeight: 700, fontSize: '0.875rem',
                                        transition: 'all 0.15s', whiteSpace: 'nowrap', overflow: 'hidden',
                                        color: active ? C.primary : C.onSurfaceV,
                                        backgroundColor: active ? C.surfaceC : 'transparent',
                                        borderRight: active ? `2px solid ${C.primary}` : '2px solid transparent',
                                    }}
                                    onMouseEnter={e => { if (!active) { e.currentTarget.style.color = C.primary; e.currentTarget.style.backgroundColor = C.surfaceC; } }}
                                    onMouseLeave={e => { if (!active) { e.currentTarget.style.color = C.onSurfaceV; e.currentTarget.style.backgroundColor = 'transparent'; } }}
                                >
                                    <span className="material-symbols-outlined" style={{ fontSize: '20px', flexShrink: 0 }}>{item.icon}</span>
                                    {!sidebarCollapsed && <span>{item.label}</span>}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* ── Bottom: usuario + colapsar + logout ── */}
                    <div style={{
                        borderTop: `1px solid ${C.outlineV}18`,
                        paddingTop: '0.875rem',
                        display: 'flex', flexDirection: 'column', gap: '0.1rem',
                    }}>
                        {/* Info de usuario */}
                        {!sidebarCollapsed && (
                            <div style={{ padding: '0.5rem 0.75rem', marginBottom: '0.15rem' }}>
                                <p style={{ fontSize: '0.8rem', fontWeight: 700, color: C.onSurface, margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</p>
                                <p style={{ fontSize: '0.65rem', color: C.onSurfaceV, opacity: 0.6, margin: 0, textTransform: 'capitalize' }}>{user?.role}</p>
                            </div>
                        )}

                        {/* Botón colapsar/expandir — ahora en el bottom */}
                        <button
                            onClick={toggleSidebar}
                            title={sidebarCollapsed ? 'Expandir menú' : 'Colapsar menú'}
                            style={{
                                display: 'flex', alignItems: 'center',
                                gap: sidebarCollapsed ? 0 : '0.75rem',
                                justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
                                padding: '0.7rem', borderRadius: '0.25rem',
                                background: 'none', border: 'none', cursor: 'pointer',
                                color: C.onSurfaceV, fontFamily: 'Manrope, sans-serif',
                                fontWeight: 700, fontSize: '0.875rem',
                                transition: 'all 0.15s', width: '100%',
                                whiteSpace: 'nowrap', overflow: 'hidden',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.color = C.primary; e.currentTarget.style.backgroundColor = C.surfaceC; }}
                            onMouseLeave={e => { e.currentTarget.style.color = C.onSurfaceV; e.currentTarget.style.backgroundColor = 'transparent'; }}
                        >
                            <span className="material-symbols-outlined" style={{ fontSize: '20px', flexShrink: 0 }}>
                                {sidebarCollapsed ? 'keyboard_double_arrow_right' : 'keyboard_double_arrow_left'}
                            </span>
                            {!sidebarCollapsed && <span>Colapsar menú</span>}
                        </button>

                        {/* Cerrar sesión */}
                        <button
                            onClick={() => setShowLogoutModal(true)}
                            title={sidebarCollapsed ? 'Cerrar Sesión' : ''}
                            style={{
                                display: 'flex', alignItems: 'center',
                                gap: sidebarCollapsed ? 0 : '0.75rem',
                                justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
                                padding: '0.7rem', borderRadius: '0.25rem',
                                background: 'none', border: 'none', cursor: 'pointer',
                                color: C.onSurfaceV, fontFamily: 'Manrope, sans-serif',
                                fontWeight: 700, fontSize: '0.875rem',
                                transition: 'all 0.15s', width: '100%',
                                whiteSpace: 'nowrap', overflow: 'hidden',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.color = C.error; e.currentTarget.style.backgroundColor = C.surfaceC; }}
                            onMouseLeave={e => { e.currentTarget.style.color = C.onSurfaceV; e.currentTarget.style.backgroundColor = 'transparent'; }}
                        >
                            <span className="material-symbols-outlined" style={{ fontSize: '20px', flexShrink: 0 }}>logout</span>
                            {!sidebarCollapsed && <span>Cerrar Sesión</span>}
                        </button>
                    </div>
                </div>
            </aside>

            {/* Modal de confirmación */}
            {showLogoutModal && (
                <LogoutModal
                    name={user?.name}
                    onConfirm={onLogout}
                    onCancel={() => setShowLogoutModal(false)}
                />
            )}
        </>
    );
}

/* ─── Export principal ─────────────────────────────────────────────── */
export default function Sidebar() {
    const { user, logout } = useAuthStore();
    const navigate = useNavigate();
    const isMobile = useIsMobile(768);

    const handleLogout = () => { logout(); navigate('/login'); };

    if (isMobile) return <MobileNav user={user} onLogout={handleLogout} />;
    return <DesktopSidebar user={user} onLogout={handleLogout} />;
}