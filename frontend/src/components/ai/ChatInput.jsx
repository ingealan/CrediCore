import QuickActions from './QuickActions';

export default function ChatInput({ input, setInput, isLoading, onSend, isMobile, inputRef }) {

    return (
        <div
            className="ai-input-bar"
            style={{ padding: isMobile ? '0.875rem 1rem calc(1.25rem + env(safe-area-inset-bottom, 0px))' : '1.25rem 2rem' }}
        >
            <div className="ai-input-wrap">
                <div className={`ai-input-box${isLoading ? ' ai-input-box--disabled' : ''}`}>
                    <input
                        ref={inputRef}
                        className="ai-input-field"
                        placeholder={
                            isMobile
                                ? 'Pregunta algo...'
                                : 'Busca una tarjeta, pide un análisis, audita usuarios...'
                        }
                        disabled={isLoading}
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && !e.shiftKey && onSend()}
                        style={{ fontSize: isMobile ? '0.8rem' : '0.875rem' }}
                    />
                    <button
                        className="ai-send-btn"
                        disabled={isLoading || !input.trim()}
                        onClick={() => onSend()}
                    >
                        <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
                            send
                        </span>
                    </button>
                </div>

                <QuickActions
                    isMobile={isMobile}
                    isLoading={isLoading}
                    onAction={label => onSend(label)}
                />
            </div>
        </div>
    );
}