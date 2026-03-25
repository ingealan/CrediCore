import { addDays, isBefore, format } from 'date-fns';
import { es } from 'date-fns/locale';
import StatusBadge from './StatusBadge';
import ActionBtn from './ActionBtn';

export function getCardStatus(card) {
    if (!card.expirationDate) return 'active';
    const d = new Date(card.expirationDate);
    const now = new Date();
    if (isBefore(d, now)) return 'expired';
    if (isBefore(d, addDays(now, 30))) return 'expiring';
    return 'active';
}

export default function CardWidget({ card, onDelete, onEdit, deleting }) {
    const status = getCardStatus(card);

    return (
        <div className={`card-widget card-widget--${status}`}>
            <div className="card-widget__body">
                <div className="card-widget__glow" />

                {/* Header */}
                <div className="card-widget__header">
                    <div>
                        <p className={`card-widget__name card-widget__name--${status}`}>{card.name}</p>
                        <p className="card-widget__id">#{card.cardId?.slice(-6) || '------'}</p>
                    </div>
                    <div className="card-widget__logo-wrap">
                        {card.logoUrl
                            ? <img
                                src={card.logoUrl}
                                alt={card.name}
                                className="card-widget__logo-img"
                                onError={e => e.target.style.display = 'none'}
                            />
                            : <span className="material-symbols-outlined card-widget__logo-fallback">credit_card</span>
                        }
                    </div>
                </div>

                {/* Description */}
                {card.description && (
                    <p className="card-widget__desc">
                        {card.description.length > 60
                            ? card.description.slice(0, 60) + '…'
                            : card.description
                        }
                    </p>
                )}

                {/* Dates */}
                <div className="card-widget__dates">
                    <div>
                        <p className="card-widget__date-label">Liberación</p>
                        <p className="card-widget__date-value">
                            {card.releaseDate
                                ? format(new Date(card.releaseDate), 'dd MMM yyyy', { locale: es })
                                : 'N/A'
                            }
                        </p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <p className="card-widget__date-label">Expira</p>
                        <p className={`card-widget__date-value${status === 'expiring' ? ' card-widget__date-value--warn' : ''}`}>
                            {status === 'expiring' && (
                                <span className="material-symbols-outlined" style={{ fontSize: '12px' }}>warning</span>
                            )}
                            {card.expirationDate
                                ? format(new Date(card.expirationDate), 'MM/yy')
                                : '--/--'
                            }
                        </p>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="card-widget__footer">
                <StatusBadge status={status} />
                <div className="card-widget__actions">
                    <ActionBtn icon="edit" colorClass="action-btn--primary" title="Editar" onClick={onEdit} />
                    <ActionBtn icon="delete" colorClass="action-btn--error" title="Eliminar" onClick={onDelete} disabled={deleting} />
                </div>
            </div>
        </div>
    );
}