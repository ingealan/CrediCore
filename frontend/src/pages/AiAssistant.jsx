import { useState, useRef, useEffect, useCallback } from 'react';
import { useUIStore } from '../store/uiStore';
import Sidebar from '../components/layout/Sidebar';
import { chat } from '../services/aiService';
import { useIsMobile } from '../hooks/useIsMobile';
import ChatMessages from '../components/ai/ChatMessages';
import ChatInput from '../components/ai/ChatInput';

export default function AIAssistant() {
    const { sidebarCollapsed } = useUIStore();
    const isMobile = useIsMobile(768);
    const marginLeft = isMobile ? 0 : (sidebarCollapsed ? '4.5rem' : '16rem');

    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const inputRef = useRef(null);
    const [messages, setMessages] = useState([]);   // { id, role, text }

    // Construye el historial en el formato que espera el backend
    const buildHistory = (currentMessages) =>
        currentMessages.map(m => ({
            role: m.role === 'user' ? 'user' : 'assistant',
            content: m.text,
        }));

    const handleSend = async (overrideText) => {
        const userText = (overrideText ?? input).trim();
        if (!userText || isLoading) return;

        const userMsg = { id: Date.now(), role: 'user', text: userText };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsLoading(true);

        try {
            const history = buildHistory(messages); // todavía sin userMsg
            const res = await chat(userText, history);

            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                role: 'assistant',
                text: res.data.response || 'Sin respuesta del servidor.',
            }]);
        } catch (err) {
            console.error('AI error:', err);
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                role: 'assistant',
                text: 'Hubo un error al conectar con el asistente. Verifica que el servidor esté activo.',
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    // Ref siempre actualizado para el listener global
    const handleSendRef = useRef(handleSend);
    useEffect(() => { handleSendRef.current = handleSend; });

    // Captura global de teclado (solo desktop): cualquier tecla enfoca el input
    const handleGlobalKey = useCallback((e) => {
        if (isMobile) return;
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        if (e.key === 'Enter') { handleSendRef.current(); return; }
        if (e.key.length !== 1) return;
        inputRef.current?.focus();
        setInput(prev => prev + e.key);
        e.preventDefault();
    }, [isMobile]);

    useEffect(() => {
        document.addEventListener('keydown', handleGlobalKey);
        return () => document.removeEventListener('keydown', handleGlobalKey);
    }, [handleGlobalKey]);

    return (
        <div className="ai-page">
            <Sidebar />

            <div
                className="ai-main"
                style={{
                    marginLeft,
                    paddingTop: isMobile ? '3.5rem' : 0,
                    transition: 'margin-left 0.2s ease',
                }}
            >
                <div style={{
                    flex: 1,
                    display: 'flex',
                    overflow: 'hidden',
                    flexDirection: 'column',
                    height: isMobile ? 'calc(100vh - 3.5rem)' : '100vh',
                }}>
                    <section className="ai-chat-section">
                        <div className="ai-chat-gradient" />

                        <ChatMessages
                            messages={messages}
                            isLoading={isLoading}
                            isMobile={isMobile}
                        />

                        <ChatInput
                            input={input}
                            setInput={setInput}
                            isLoading={isLoading}
                            onSend={handleSend}
                            isMobile={isMobile}
                            inputRef={inputRef}
                        />
                    </section>
                </div>
            </div>
        </div>
    );
}