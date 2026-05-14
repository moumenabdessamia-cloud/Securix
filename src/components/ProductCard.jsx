import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function ProductCard({ product }) {
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const prix = product.is_on_sale && product.sale_price
        ? product.sale_price
        : product.product_price;

    return (
        <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '12px', // Coins arrondis modernes
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', // Ombre douce
            transition: 'transform 0.2s, box-shadow 0.2s', // Animation fluide
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            height: '100%' // Pour que toutes les cartes aient la même hauteur
        }}>
            
            {/* Conteneur de l'image */}
            <div
                onClick={() => navigate(`/produit/${product.id}`)}
                style={{
                    background: '#F8FAFC', // Gris très clair (propre)
                    height: '220px', // Hauteur fixe pour uniformité
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    padding: '1rem',
                    position: 'relative'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'} // Zoom léger image
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
                <img
                    src={`http://localhost:8000/storage/${product.product_image}`}
                    alt={product.product_title}
                    style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                    onError={e => e.target.style.display = 'none'}
                />
            </div>

            {/* Contenu de la carte */}
            <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                
                {/* Titre */}
                <h3 style={{ 
                    margin: '0 0 8px', 
                    fontSize: '1.1rem', 
                    color: '#1E293B', // Bleu Nuit très foncé
                    fontWeight: '700',
                    lineHeight: '1.4'
                }}>
                    {product.product_title}
                </h3>

                {/* Stock */}
                <div style={{ 
                    margin: '0 0 12px', 
                    fontSize: '0.85rem', 
                    color: product.stock_qty <= product.stock_min ? '#EF4444' : '#64748B', // Rouge si stock bas
                    fontWeight: '500'
                }}>
                    {product.stock_qty <= product.stock_min 
                        ? `⚠️ Stock Faible (${product.stock_qty})` 
                        : `✅ En Stock : ${product.stock_qty} unités`
                    }
                </div>

                {/* Gestion du Prix */}
                {product.is_on_sale && product.sale_price ? (
                    <div style={{ margin: '0 0 16px' }}>
                        <span style={{ fontSize: '0.9rem', color: '#94A3B8', textDecoration: 'line-through', marginRight: '8px' }}>
                            {product.product_price} MAD
                        </span>
                        <span style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#0F172A' }}>
                            {product.sale_price} MAD
                        </span>
                        <span style={{ 
                            marginLeft: '8px', 
                            background: '#DCFCE7', 
                            color: '#166534', // Vert discret
                            fontSize: '10px', 
                            padding: '2px 6px', 
                            borderRadius: '4px', 
                            fontWeight: '700' 
                        }}>
                            -PROMO
                        </span>
                    </div>
                ) : (
                    <div style={{ margin: '0 0 16px', fontSize: '1.3rem', fontWeight: 'bold', color: '#0F172A' }}>
                        {product.product_price} MAD
                    </div>
                )}

                {/* Pousse le bouton vers le bas de la carte */}
                <div style={{ marginTop: 'auto' }}>
                    <button
                        onClick={() => addToCart(product)}
                        style={{ 
                            width: '100%', 
                            padding: '12px', 
                            background: '#F97316', // Orange Sécurité
                            color: 'white', 
                            border: 'none', 
                            borderRadius: '8px', 
                            cursor: 'pointer', 
                            fontWeight: '700', 
                            letterSpacing: '0.5px',
                            transition: 'background 0.2s',
                            boxShadow: '0 4px 6px rgba(249, 115, 22, 0.2)'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = '#EA580C'} // Orange plus foncé au survol
                        onMouseLeave={(e) => e.currentTarget.style.background = '#F97316'}
                    >
                        AJOUTER AU PANIER
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;