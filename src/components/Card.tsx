import './Card.css';

interface CardStreamingProps {
    title: string;
    description: string;
    imageSrc: string;
    dePrice: number;
    porPrice: number;
    paymentMethod: string;
    validity: string;
    isLive?: boolean;
    onAddToCart: () => void;
}

// Implementação sem React.FC
export function CardStreaming({
    title,
    description,
    imageSrc,
    dePrice,
    porPrice,
    paymentMethod,
    validity,
    onAddToCart,
}: CardStreamingProps){
    const formatCurrency = (value: number) =>
        new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

    return (
        <div className="card-streaming">
            <div className="card-image-container">
                <img src={imageSrc} alt={`Capa do streaming ${title}`} className="card-image" />
                <button className="ver-mais-btn">Ver Mais</button>
            </div>
            <div className="card-content">
                <h3 className="card-title">{title}</h3>
                <p className="card-description">{description}</p>

                <div className="card-price-info">
                    <span className="de-price">De: {formatCurrency(dePrice)} Mensal</span>
                    <span className="por-price">Por: {formatCurrency(porPrice)} Mensal</span>
                </div>

                <p className="card-payment-method">Pagamento: {paymentMethod}.</p>
                <p className="card-validity">{validity}</p>

                <button
                    className="add-to-cart-btn"
                    onClick={onAddToCart}
                >
                    <span className="cart-icon">🛒</span> Adicionar ao carrinho
                </button>
            </div>
        </div>
    );
}

