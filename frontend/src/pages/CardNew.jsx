import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { addYears, format, isValid, parseISO } from 'date-fns';
import toast from 'react-hot-toast';

import { createCard, getCard, updateCard } from '../services/cardService';
import { useUIStore } from '../store/uiStore';
import { useIsMobile } from '../hooks/useIsMobile';
import Sidebar from '../components/layout/Sidebar';

import { C, inputBase, fs, bs, ef, eb, cardSchema, validateCedula, getAutoLogo } from '../components/cardsnew/constants';
import Field from '../components/cardsnew/Field';
import LogoPicker from '../components/cardsnew/LogoPicker';
import CardPreview from '../components/cardsnew/CardPreview';
import MiniCardPreview from '../components/cardsnew/MiniCardPreview';
import SuccessModal from '../components/cardsnew/SuccessModal';
import SubmitBtn from '../components/cardsnew/SubmitBtn';

export default function CardNew() {
    const { id } = useParams();
    const isEdit = !!id;
    const { sidebarCollapsed } = useUIStore();
    const navigate = useNavigate();
    const isMobile = useIsMobile(768);

    const [loading, setLoading] = useState(false);
    const [successCard, setSuccessCard] = useState(null);
    const [logoAutoDetected, setLogoAutoDetected] = useState(false);
    const [previewOpen, setPreviewOpen] = useState(true);

    const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
        resolver: zodResolver(cardSchema),
        defaultValues: {
            name: '', description: '', logoUrl: '', ownerCedula: '',
            releaseDate: format(new Date(), 'yyyy-MM-dd'),
        },
    });

    const { name, description, logoUrl, ownerCedula, releaseDate } = watch();

    // Auto-detect logo from card name
    useEffect(() => {
        const detected = getAutoLogo(name);
        if (detected && !logoUrl) { setValue('logoUrl', detected); setLogoAutoDetected(true); }
        else if (!detected && logoAutoDetected) { setValue('logoUrl', ''); setLogoAutoDetected(false); }
    }, [name]);

    // Load existing card when editing
    useEffect(() => {
        if (!isEdit) return;
        getCard(id)
            .then(res => {
                const c = res.data;
                setValue('name', c.name);
                setValue('description', c.description);
                setValue('logoUrl', c.logoUrl || '');
                setValue('ownerCedula', c.ownerCedula);
                setValue('releaseDate', format(new Date(c.releaseDate), 'yyyy-MM-dd'));
            })
            .catch(() => { toast.error('Tarjeta no encontrada'); navigate('/cards'); });
    }, [id]);

    const expirationDisplay = releaseDate && isValid(parseISO(releaseDate))
        ? format(addYears(parseISO(releaseDate), 4), 'dd/MM/yyyy')
        : '—';

    const cedulaValid = ownerCedula?.length === 10 && validateCedula(ownerCedula);

    const fixDate = (dateStr) => {
        const [year, month, day] = dateStr.split('-').map(Number);
        return new Date(year, month - 1, day, 12, 0, 0).toISOString();
    };

    const onSubmit = async (data) => {
        setLoading(true);
        try {
            const payload = {
                ...data,
                releaseDate: fixDate(data.releaseDate),
                logoUrl: data.logoUrl || getAutoLogo(data.name) || '',
            };
            const res = isEdit
                ? await updateCard(id, payload)
                : await createCard(payload);
            setSuccessCard(res.data);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Error');
        } finally {
            setLoading(false);
        }
    };

    const mainPad = isMobile ? '1.25rem' : '2rem';

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: C.bg, color: C.onSurface, fontFamily: 'Inter, sans-serif' }}>
            {successCard && <SuccessModal card={successCard} onClose={() => navigate('/cards')} />}

            <Sidebar />

            <main style={{
                marginLeft: isMobile ? 0 : (sidebarCollapsed ? '4.5rem' : '16rem'),
                padding: mainPad,
                paddingTop: isMobile ? `calc(3.5rem + ${mainPad})` : mainPad,
                flex: 1, transition: 'margin-left 0.2s ease',
                display: 'flex', flexDirection: 'column', gap: isMobile ? '1.25rem' : '2rem',
                minWidth: 0,
            }}>

                {/* ── Breadcrumb + Title ── */}
                <div>
                    <nav style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.6rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: `${C.onSurfaceV}60`, marginBottom: '0.75rem', fontFamily: 'Manrope, sans-serif' }}>
                        <Link to="/cards" style={{ color: `${C.onSurfaceV}60`, textDecoration: 'none' }}
                            onMouseEnter={e => e.currentTarget.style.color = C.onSurfaceV}
                            onMouseLeave={e => e.currentTarget.style.color = `${C.onSurfaceV}60`}
                        >Tarjetas</Link>
                        <span className="material-symbols-outlined" style={{ fontSize: '12px' }}>chevron_right</span>
                        <span style={{ color: C.primary }}>Emitir Nueva</span>
                    </nav>
                    <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 900, fontSize: isMobile ? '1.35rem' : '1.75rem', letterSpacing: '-0.04em', textTransform: 'uppercase', margin: 0 }}>
                        Protocolo de Emisión
                    </h2>
                    {!isMobile && (
                        <p style={{ fontSize: '0.875rem', color: C.onSurfaceV, marginTop: '0.25rem', maxWidth: '32rem' }}>
                            Configura los datos de tu nueva credencial. Las fechas y el ID se generan automáticamente.
                        </p>
                    )}
                </div>

                {/* ── Mobile: collapsible preview ── */}
                {isMobile && previewOpen && (
                    <MiniCardPreview name={name} logoUrl={logoUrl} releaseDate={releaseDate} onToggle={() => setPreviewOpen(false)} />
                )}
                {isMobile && !previewOpen && (
                    <button onClick={() => setPreviewOpen(true)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: `1px dashed ${C.outlineV}30`, borderRadius: '0.375rem', padding: '0.6rem 0.875rem', cursor: 'pointer', color: C.onSurfaceV, fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        <span className="material-symbols-outlined" style={{ fontSize: '16px', color: C.primary }}>credit_card</span>
                        Mostrar vista previa
                    </button>
                )}

                {/* ── Content grid ── */}
                <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1.2fr', gap: isMobile ? '1.25rem' : '2rem', alignItems: 'start' }}>

                    {/* Form panel */}
                    <div style={{ backgroundColor: C.surfaceC, borderRadius: '0.5rem', padding: isMobile ? '1.5rem 1.25rem' : '2.5rem', position: 'relative', overflow: 'hidden', boxShadow: '0 20px 60px -10px rgba(0,0,0,0.4)' }}>
                        <div style={{ position: 'absolute', top: 0, left: 0, width: '3px', height: '100%', background: `linear-gradient(180deg, ${C.primary} 0%, ${C.primaryC} 100%)` }} />

                        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                            {/* ID — readonly */}
                            <Field label="ID de Tarjeta">
                                <div style={{ position: 'relative' }}>
                                    <input readOnly value="Autogenerado en el servidor"
                                        style={{ ...inputBase, color: `${C.onSurfaceV}50`, cursor: 'not-allowed', paddingRight: '2.5rem', boxShadow: `0 0 0 1px ${C.outlineV}20` }}
                                    />
                                    <span className="material-symbols-outlined" style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', fontSize: '16px', color: `${C.onSurfaceV}40` }}>lock</span>
                                </div>
                            </Field>

                            {/* Nombre */}
                            <Field label="Nombre" required error={errors.name?.message}>
                                <div style={{ position: 'relative' }}>
                                    <input {...register('name')} placeholder="Ej. Visa Platinum"
                                        style={{ ...inputBase, paddingRight: '2.5rem', boxShadow: errors.name ? eb.boxShadow : bs.boxShadow }}
                                        onFocus={e => e.target.style.boxShadow = errors.name ? ef.boxShadow : fs.boxShadow}
                                        onBlur={e => e.target.style.boxShadow = errors.name ? eb.boxShadow : bs.boxShadow}
                                    />
                                    {!errors.name && name?.length >= 5 && (
                                        <span className="material-symbols-outlined" style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', fontSize: '16px', color: C.primary }}>check_circle</span>
                                    )}
                                </div>
                            </Field>

                            {/* Descripción */}
                            <Field label="Descripción" required error={errors.description?.message}>
                                <div style={{ position: 'relative' }}>
                                    <textarea {...register('description')} rows={3} placeholder="Detalles de beneficios, red, límites..."
                                        style={{ ...inputBase, resize: 'vertical', lineHeight: 1.6, boxShadow: errors.description ? eb.boxShadow : bs.boxShadow }}
                                        onFocus={e => e.target.style.boxShadow = errors.description ? ef.boxShadow : fs.boxShadow}
                                        onBlur={e => e.target.style.boxShadow = errors.description ? eb.boxShadow : bs.boxShadow}
                                    />
                                    <span style={{ position: 'absolute', bottom: '0.5rem', right: '0.75rem', fontSize: '0.6rem', color: description?.length > 90 ? C.error : `${C.onSurfaceV}40` }}>
                                        {description?.length || 0}/100
                                    </span>
                                </div>
                            </Field>

                            {/* Cédula */}
                            <Field label="Cédula del Propietario" required error={errors.ownerCedula?.message}
                                hint={cedulaValid ? '✓ Cédula válida — Registro Civil Ecuador' : null}
                            >
                                <div style={{ position: 'relative' }}>
                                    <span className="material-symbols-outlined" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', fontSize: '16px', color: C.outlineV, pointerEvents: 'none' }}>badge</span>
                                    <input {...register('ownerCedula')} placeholder="1234567890" maxLength={10}
                                        style={{ ...inputBase, paddingLeft: '2.5rem', paddingRight: '2.5rem', fontFamily: 'monospace', letterSpacing: '0.1em', boxShadow: errors.ownerCedula ? eb.boxShadow : cedulaValid ? `0 0 0 1px ${C.primary}50` : bs.boxShadow }}
                                        onFocus={e => e.target.style.boxShadow = errors.ownerCedula ? ef.boxShadow : fs.boxShadow}
                                        onBlur={e => e.target.style.boxShadow = errors.ownerCedula ? eb.boxShadow : cedulaValid ? `0 0 0 1px ${C.primary}50` : bs.boxShadow}
                                    />
                                    {cedulaValid && !errors.ownerCedula && (
                                        <span className="material-symbols-outlined" style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', fontSize: '16px', color: C.primary }}>check_circle</span>
                                    )}
                                </div>
                            </Field>

                            {/* Logo */}
                            <Field label="Logo de la Tarjeta" error={errors.logoUrl?.message}
                                hint={logoAutoDetected ? 'Logo detectado automáticamente' : null}
                            >
                                <div style={{ position: 'relative' }}>
                                    <span className="material-symbols-outlined" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', fontSize: '16px', color: C.outlineV, pointerEvents: 'none' }}>link</span>
                                    <input {...register('logoUrl')} type="url" placeholder="Opcional — elige abajo o pega un link"
                                        style={{ ...inputBase, paddingLeft: '2.5rem', boxShadow: errors.logoUrl ? eb.boxShadow : bs.boxShadow }}
                                        onFocus={e => e.target.style.boxShadow = errors.logoUrl ? ef.boxShadow : fs.boxShadow}
                                        onBlur={e => { e.target.style.boxShadow = errors.logoUrl ? eb.boxShadow : bs.boxShadow; if (!e.target.value) setLogoAutoDetected(false); }}
                                    />
                                </div>
                                <LogoPicker currentUrl={logoUrl} onSelect={url => { setValue('logoUrl', url); setLogoAutoDetected(false); }} />
                            </Field>

                            {/* Fechas */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <Field label="Fecha de Liberación" required error={errors.releaseDate?.message}>
                                    <input {...register('releaseDate')} type="date"
                                        style={{ ...inputBase, boxShadow: errors.releaseDate ? eb.boxShadow : bs.boxShadow, colorScheme: 'dark' }}
                                        onFocus={e => e.target.style.boxShadow = fs.boxShadow}
                                        onBlur={e => e.target.style.boxShadow = bs.boxShadow}
                                    />
                                </Field>
                                <Field label="Fecha de Caducidad">
                                    <div style={{ position: 'relative' }}>
                                        <input readOnly value={expirationDisplay}
                                            style={{ ...inputBase, color: `${C.onSurfaceV}60`, cursor: 'not-allowed', paddingRight: '2.5rem', boxShadow: `0 0 0 1px ${C.outlineV}20` }}
                                        />
                                        <span className="material-symbols-outlined" style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', fontSize: '16px', color: `${C.onSurfaceV}40` }}>lock</span>
                                    </div>
                                </Field>
                            </div>

                            <div style={{ height: '1px', backgroundColor: `${C.outlineV}15` }} />

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <SubmitBtn loading={loading} />
                                <button type="button" onClick={() => navigate('/cards')}
                                    style={{ padding: '0.85rem 1.25rem', border: 'none', background: 'transparent', color: C.onSurfaceV, cursor: 'pointer', fontSize: '0.7rem', fontFamily: 'Manrope, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', transition: 'color 0.15s' }}
                                    onMouseEnter={e => e.currentTarget.style.color = C.onSurface}
                                    onMouseLeave={e => e.currentTarget.style.color = C.onSurfaceV}
                                >
                                    Cancelar
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Desktop: full card preview */}
                    {!isMobile && (
                        <div style={{ backgroundColor: C.surfaceContLow, borderRadius: '0.5rem', border: `2px solid ${C.primary}08`, position: 'relative', overflow: 'hidden', minHeight: '32rem' }}>
                            <CardPreview name={name} logoUrl={logoUrl} releaseDate={releaseDate} />
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}