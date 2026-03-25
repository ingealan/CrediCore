import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import toast from 'react-hot-toast';
import { useAuthStore } from '../store/authStore';
import { login as loginApi } from '../services/authService';
import { useIsMobile } from '../hooks/useIsMobile';

const schema = z.object({
    email: z.string().email('Email inválido'),
    password: z.string().min(6, 'Mínimo 6 caracteres'),
});

export default function Login() {
    const navigate = useNavigate();
    const { login, isAuthenticated } = useAuthStore();
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const isMobile = useIsMobile();

    useEffect(() => {
        document.body.classList.add('login-page');
        return () => document.body.classList.remove('login-page');
    }, []);

    useEffect(() => {
        if (isAuthenticated) navigate('/dashboard');
    }, [isAuthenticated, navigate]);

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(schema),
    });

    const onSubmit = async (data) => {
        setLoading(true);
        try {
            const res = await loginApi(data);
            login(res.data.token, res.data.user);
            toast.success('Bienvenido a CrediCore');
            navigate('/dashboard');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Credenciales incorrectas');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="min-h-screen w-full flex flex-col items-center justify-center font-body"
            style={{
                backgroundColor: '#0b1326',
                padding: isMobile ? '1rem' : '1.5rem',
            }}
        >
            <main
                className="w-full shadow-2xl overflow-hidden"
                style={{
                    maxWidth: isMobile ? '100%' : '860px',
                    backgroundColor: '#131b2e',
                    borderRadius: isMobile ? '0.75rem' : '0.875rem',
                    boxShadow: '0 25px 50px -12px #060d20',
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                }}
            >
                {/* ── LEFT: Branding ── */}
                {!isMobile && (
                    <section
                        className="flex flex-col justify-between overflow-hidden relative"
                        style={{
                            backgroundColor: '#060d20',
                            padding: '2rem',
                            borderRadius: '0.875rem 0 0 0.875rem',
                            minHeight: '480px',
                        }}
                    >
                        {/* Background image */}
                        <div className="absolute inset-0 z-0 opacity-40">
                            <img
                                src="https://i.pinimg.com/originals/26/8a/35/268a3590ee84b2c24fb83a5271d9a84e.gif"
                                alt=""
                                className="w-full h-full object-cover grayscale mix-blend-luminosity"
                            />
                            <div className="absolute inset-0" style={{
                                background: 'linear-gradient(to top, #060d20 0%, transparent 50%, #060d20 100%)',
                            }} />
                        </div>

                        {/* Logo */}
                        <div className="z-10 flex items-center gap-2.5">
                            <img
                                src="/favicon.ico"
                                alt="CrediCore Logo"
                                className="w-8 h-8 drop-shadow-[0_0_12px_rgba(173,198,255,0.4)]"
                            />
                            <span
                                className="font-headline font-black tracking-tighter uppercase"
                                style={{ color: '#adc6ff', fontSize: '1.2rem' }}
                            >
                                CrediCore
                            </span>
                        </div>

                        {/* Headline */}
                        <div className="z-10 space-y-2">
                            <h1
                                className="font-headline font-extrabold tracking-tight leading-[1.1]"
                                style={{ color: '#dbe2fd', fontSize: '2.2rem' }}
                            >
                                The <br />
                                <span style={{ color: '#4d8eff' }}>Sovereign</span> <br />
                                Ledger
                            </h1>
                            <p
                                className="font-light leading-relaxed"
                                style={{ color: '#8c909f', fontSize: '0.8rem', maxWidth: '26ch' }}
                            >
                                Acceda a la arquitectura financiera más robusta del mercado.
                                Precisión institucional, control absoluto.
                            </p>
                        </div>

                        {/* Badge */}
                        <div className="z-10 flex items-center gap-2" style={{ color: '#b9c8de' }}>
                            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>security</span>
                            <span
                                className="font-label uppercase"
                                style={{ fontSize: '0.6rem', letterSpacing: '0.2em', opacity: 0.6 }}
                            >
                                Sistemas Cifrados Clase A
                            </span>
                        </div>
                    </section>
                )}

                {/* ── RIGHT: Form ── */}
                <section
                    className="flex flex-col justify-between overflow-hidden relative"
                    style={{
                        backgroundColor: '#171f33',
                        padding: isMobile ? '1.75rem 1.5rem' : '2rem',
                        borderRadius: isMobile ? '0.75rem' : '0 0.875rem 0.875rem 0',
                        gap: '1.5rem',
                    }}
                >
                    {/* Glow decos */}
                    <div
                        className="absolute bottom-0 right-0 pointer-events-none"
                        style={{
                            width: '10rem', height: '10rem',
                            background: 'rgba(173,198,255,0.04)',
                            filter: 'blur(60px)',
                            marginBottom: '-5rem', marginRight: '-5rem',
                        }}
                    />
                    <div
                        className="absolute top-0 left-0 pointer-events-none"
                        style={{
                            width: '10rem', height: '10rem',
                            background: 'rgba(173,198,255,0.04)',
                            filter: 'blur(60px)',
                            marginTop: '-5rem', marginLeft: '-5rem',
                        }}
                    />

                    {/* Mobile logo */}
                    {isMobile && (
                        <div className="flex flex-col items-center gap-1">
                            <img
                                src="/favicon.ico"
                                alt="CrediCore Logo"
                                className="w-10 h-10 drop-shadow-[0_0_10px_rgba(173,198,255,0.3)]"
                            />
                            <span
                                className="font-headline font-black tracking-tighter uppercase"
                                style={{ color: '#adc6ff', fontSize: '1.1rem' }}
                            >
                                CrediCore
                            </span>
                            <span
                                className="tracking-[0.2em] uppercase"
                                style={{ color: '#8c909f', fontSize: '0.6rem' }}
                            >
                                The Sovereign Ledger
                            </span>
                        </div>
                    )}

                    {/* Heading */}
                    <div className="relative z-10">
                        <h2
                            className="font-headline font-bold tracking-tight mb-0.5"
                            style={{ color: '#dbe2fd', fontSize: '1.25rem' }}
                        >
                            Autenticación
                        </h2>
                        <p style={{ color: '#8c909f', fontSize: '0.78rem' }}>
                            Ingrese sus credenciales de acceso institucional.
                        </p>
                    </div>

                    {/* Form */}
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="relative z-10 flex flex-col gap-3"
                    >
                        {/* Email */}
                        <div className="space-y-1">
                            <label
                                className="block text-xs font-label uppercase tracking-widest ml-1"
                                style={{ color: '#c2c6d6', fontSize: '0.6rem' }}
                            >
                                Identificador de Usuario
                            </label>
                            <div className="relative">
                                <span
                                    className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                                    style={{ color: '#8c909f', fontSize: '16px' }}
                                >
                                    person
                                </span>
                                <input
                                    {...register('email')}
                                    type="email"
                                    placeholder="usuario@credicore.vault"
                                    className="w-full border-none outline-none font-body transition-all"
                                    style={{
                                        backgroundColor: '#060d20',
                                        color: '#dbe2fd',
                                        borderRadius: '0.5rem',
                                        padding: '0.6rem 1rem 0.6rem 2.25rem',
                                        fontSize: '0.82rem',
                                        boxShadow: errors.email
                                            ? '0 0 0 1px #ffb4ab'
                                            : '0 0 0 1px rgba(66,71,84,0.3)',
                                    }}
                                    onFocus={e => {
                                        if (!errors.email) {
                                            e.target.style.boxShadow = '0 0 0 1px rgba(173,198,255,0.4)';
                                            e.target.style.backgroundColor = '#222a3e';
                                        }
                                    }}
                                    onBlur={e => {
                                        if (!errors.email) {
                                            e.target.style.boxShadow = '0 0 0 1px rgba(66,71,84,0.3)';
                                            e.target.style.backgroundColor = '#060d20';
                                        }
                                    }}
                                />
                            </div>
                            {errors.email && (
                                <p className="text-xs ml-1" style={{ color: '#ffb4ab' }}>
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div className="space-y-1">
                            <div className="flex justify-between items-center px-1">
                                <label
                                    className="font-label uppercase tracking-widest"
                                    style={{ color: '#c2c6d6', fontSize: '0.6rem' }}
                                >
                                    Clave de Acceso
                                </label>
                            </div>
                            <div className="relative">
                                <span
                                    className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                                    style={{ color: '#8c909f', fontSize: '16px' }}
                                >
                                    lock
                                </span>
                                <input
                                    {...register('password')}
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="••••••••••••"
                                    className="w-full border-none outline-none font-body transition-all"
                                    style={{
                                        backgroundColor: '#060d20',
                                        color: '#dbe2fd',
                                        borderRadius: '0.5rem',
                                        padding: '0.6rem 2.75rem 0.6rem 2.25rem',
                                        fontSize: '0.82rem',
                                        boxShadow: errors.password
                                            ? '0 0 0 1px #ffb4ab'
                                            : '0 0 0 1px rgba(66,71,84,0.3)',
                                    }}
                                    onFocus={e => {
                                        if (!errors.password) {
                                            e.target.style.boxShadow = '0 0 0 1px rgba(173,198,255,0.4)';
                                            e.target.style.backgroundColor = '#222a3e';
                                        }
                                    }}
                                    onBlur={e => {
                                        if (!errors.password) {
                                            e.target.style.boxShadow = '0 0 0 1px rgba(66,71,84,0.3)';
                                            e.target.style.backgroundColor = '#060d20';
                                        }
                                    }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                                    style={{ color: '#8c909f' }}
                                    onMouseEnter={e => e.currentTarget.style.color = '#dbe2fd'}
                                    onMouseLeave={e => e.currentTarget.style.color = '#8c909f'}
                                >
                                    <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                                        {showPassword ? 'visibility_off' : 'visibility'}
                                    </span>
                                </button>
                            </div>
                            {errors.password && (
                                <p className="text-xs ml-1" style={{ color: '#ffb4ab' }}>
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Remember */}
                        <div className="flex items-center gap-2.5">
                            <input
                                type="checkbox"
                                id="remember"
                                className="w-4 h-4 cursor-pointer flex-shrink-0"
                                style={{ accentColor: '#4d8eff' }}
                            />
                            <label
                                htmlFor="remember"
                                className="select-none cursor-pointer"
                                style={{ color: '#8c909f', fontSize: '0.78rem' }}
                            >
                                Mantener sesión activa por 24 horas
                            </label>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full font-headline font-extrabold uppercase tracking-widest transition-all active:scale-[0.98] disabled:opacity-70"
                            style={{
                                background: 'linear-gradient(135deg, #adc6ff 0%, #4d8eff 100%)',
                                color: '#00285d',
                                borderRadius: '0.5rem',
                                padding: '0.7rem 1rem',
                                fontSize: '0.75rem',
                                boxShadow: '0 8px 20px -4px rgba(77,142,255,0.25)',
                            }}
                            onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.1)'}
                            onMouseLeave={e => e.currentTarget.style.filter = 'brightness(1)'}
                        >
                            {loading ? (
                                <div
                                    className="mx-auto w-4 h-4 border-2 rounded-full animate-spin"
                                    style={{ borderColor: 'rgba(0,40,93,0.3)', borderTopColor: '#00285d' }}
                                />
                            ) : (
                                'Iniciar Sesión Segura'
                            )}
                        </button>
                    </form>

                    {/* Footer */}
                    <p
                        className="relative z-10 text-center"
                        style={{ color: 'rgba(140,144,159,0.4)', fontSize: '0.58rem' }}
                    >
                        Propiedad de CrediCore S.A. © 2026 · Acceso restringido solo a personal autorizado.
                    </p>
                </section>
            </main>
        </div>
    );
}