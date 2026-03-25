export default function ActionBtn({ icon, colorClass, title, onClick, disabled }) {
    return (
        <button
            title={title}
            onClick={onClick}
            disabled={disabled}
            className={`action-btn ${colorClass}`}
        >
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>{icon}</span>
        </button>
    );
}