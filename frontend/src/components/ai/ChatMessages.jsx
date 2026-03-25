import { useRef, useEffect } from 'react';
import AIAvatar from './AIAvatar';
import AssistantText from './AssistantText';

export default function ChatMessages({ messages, isLoading, isMobile }) {
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    if (messages.length === 0 && !isLoading) {
        return (
            <div className="ai-empty-state" style={{ paddingBottom: '12vh' }}>
                <span
                    className="material-symbols-outlined"
                    style={{ fontSize: isMobile ? '2.5rem' : '3rem', color: '#adc6ff', opacity: 0.6 }}
                >
                    smart_toy
                </span>
                <p style={{
                    fontSize: isMobile ? '0.95rem' : '1rem',
                    fontWeight: 700,
                    fontFamily: 'Manrope, sans-serif',
                    color: '#dbe2fd',
                    margin: 0,
                }}>
                    ARIA — Asistente CrediCore
                </p>
                <p style={{
                    fontSize: '0.8rem',
                    color: '#c2c6d6',
                    margin: 0,
                    textAlign: 'center',
                    maxWidth: '24rem',
                    padding: '0 1rem',
                }}>
                    Puedo buscar tarjetas, analizar vencimientos, mostrarte tendencias y auditar
                    actividad de usuarios. Pregúntame lo que necesites.
                </p>
            </div>
        );
    }

    return (
        <div
            className="ai-messages"
            style={{ padding: isMobile ? '1.5rem 1rem 0.5rem' : '2rem 3rem 1rem' }}
        >
            {messages.map(msg => (
                <div
                    key={msg.id}
                    className={`ai-msg-row${msg.role === 'user' ? ' ai-msg-row--user' : ''}`}
                    style={{ gap: isMobile ? '0.75rem' : '1.5rem' }}
                >
                    {msg.role === 'assistant' ? (
                        <AIAvatar isMobile={isMobile} />
                    ) : (
                        <div
                            className="ai-user-avatar"
                            style={{
                                width: isMobile ? '2rem' : '2.5rem',
                                height: isMobile ? '2rem' : '2.5rem',
                            }}
                        >
                            <span
                                className="material-symbols-outlined"
                                style={{ fontSize: isMobile ? '16px' : '18px', color: '#c2c6d6' }}
                            >
                                person
                            </span>
                        </div>
                    )}

                    <div style={{ flex: 1, minWidth: 0 }}>
                        {msg.role === 'user' ? (
                            <div
                                className="ai-bubble-user"
                                style={{
                                    fontSize: isMobile ? '0.8rem' : '0.875rem',
                                    padding: isMobile ? '0.7rem 1rem' : '0.875rem 1.25rem',
                                }}
                            >
                                {msg.text}
                            </div>
                        ) : (
                            <div
                                className="ai-bubble-assistant"
                                style={{ fontSize: isMobile ? '0.8rem' : '0.875rem' }}
                            >
                                <AssistantText text={msg.text} />
                            </div>
                        )}
                    </div>
                </div>
            ))}

            {isLoading && (
                <div className="ai-msg-row" style={{ gap: isMobile ? '0.75rem' : '1.5rem' }}>
                    <AIAvatar isMobile={isMobile} />
                    <div style={{ flex: 1, paddingTop: '0.4rem' }}>
                        <p className="ai-thinking">Consultando el sistema...</p>
                    </div>
                </div>
            )}

            <div ref={messagesEndRef} style={{ marginTop: '-1.5rem' }} />
        </div>
    );
}