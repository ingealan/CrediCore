export default function StatusBadge({ status }) {
    return (
        <div className={`status-badge status-badge--${status}`}>
            <span className="status-badge__dot" />
            <span className="status-badge__label">
                {{ active: 'Activa', expiring: 'Por Vencer', expired: 'Expirada' }[status] ?? 'Activa'}
            </span>
        </div>
    );
}