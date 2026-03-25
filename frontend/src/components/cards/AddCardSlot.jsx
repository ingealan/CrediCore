export default function AddCardSlot({ onClick }) {
    return (
        <button onClick={onClick} className="add-card-slot">
            <div className="add-card-slot__icon">
                <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>add</span>
            </div>
            <div>
                <p className="add-card-slot__title">Emitir nueva tarjeta</p>
                <p className="add-card-slot__sub">Registra una nueva credencial en el sistema</p>
            </div>
        </button>
    );
}