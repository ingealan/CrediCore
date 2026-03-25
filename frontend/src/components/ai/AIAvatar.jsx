export default function AIAvatar({ isMobile }) {
    return (
        <div
            className="ai-avatar"
            style={{
                width: isMobile ? '2rem' : '2.5rem',
                height: isMobile ? '2rem' : '2.5rem',
                flexShrink: 0,
            }}
        >
            <span
                className="material-symbols-outlined"
                style={{ fontSize: isMobile ? '17px' : '20px', color: '#adc6ff' }}
            >
                smart_toy
            </span>
        </div>
    );
}