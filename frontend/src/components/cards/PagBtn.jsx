export default function PagBtn({ onClick, icon, label, right, disabled }) {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`pag-btn${right ? ' pag-btn--right' : ''}${disabled ? ' pag-btn--disabled' : ''}`}
        >
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>{icon}</span>
            {label}
        </button>
    );
}