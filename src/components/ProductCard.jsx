import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function ProductCard({ product }) {
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const prix = product.is_on_sale && product.sale_price
        ? product.sale_price
        : product.product_price;

    return (
        <div style={{ border: '1px solid #e0d9d0', borderRadius: '8px', overflow: 'hidden', background: 'white' }}>
            <div
                onClick={() => navigate(`/produit/${product.id}`)}
                style={{ background: '#f5f0e8', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
            >
                <img
                    src={`http://localhost:8000/storage/${product.product_image}`}
                    alt={product.product_title}
                    style={{ maxHeight: '180px', maxWidth: '100%', objectFit: 'contain' }}
                    onError={e => e.target.style.display = 'none'}
                />
            </div>
            <div style={{ padding: '16px' }}>
                <h3 style={{ margin: '0 0 8px', fontSize: '16px', color: '#2a2a2a' }}>{product.product_title}</h3>
                <p style={{ margin: '0 0 4px', fontSize: '13px', color: product.stock_qty <= product.stock_min ? 'red' : '#7a9e7e' }}>
                    Stock : {product.stock_qty} unités
                </p>

                {/* Prix avec solde */}
                {product.is_on_sale && product.sale_price ? (
                    <div style={{ margin: '0 0 12px' }}>
                        <span style={{ fontSize: '14px', color: '#aaa', textDecoration: 'line-through', marginRight: '8px' }}>
                            {product.product_price} MAD
                        </span>
                        <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#e74c3c' }}>
                            {product.sale_price} MAD
                        </span>
                        <span style={{ marginLeft: '8px', background: '#fde8e8', color: '#e74c3c', fontSize: '11px', padding: '2px 6px', borderRadius: '4px', fontWeight: '600' }}>
                            🔥 OFFRE
                        </span>
                    </div>
                ) : (
                    <p style={{ margin: '0 0 12px', fontSize: '20px', fontWeight: 'bold', color: '#c9a84c' }}>
                        {product.product_price} MAD
                    </p>
                )}

                <button
                    onClick={() => addToCart(product)}
                    style={{ width: '100%', padding: '10px', background: '#3b3228', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', letterSpacing: '1px' }}
                >
                    AJOUTER AU PANIER
                </button>
            </div>
        </div>
    );
}

export default ProductCard;