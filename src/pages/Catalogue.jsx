import { useEffect, useState } from 'react';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';
import { useNavigate } from 'react-router-dom';

function Catalogue() {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        api.get('/products/featured').then(res => setFeaturedProducts(res.data));
    }, []);

    const categories = [
        { id: 1, name: 'Casques', color: '#c9a84c' },
        { id: 2, name: 'Gants', color: '#7a9e7e' },
        { id: 3, name: 'Chaussures', color: '#5a3e2b' },
        { id: 4, name: 'Gilets', color: '#e67e22' },
        { id: 5, name: 'Lunettes', color: '#2980b9' },
    ];

    return (
        <div>
            {/* Bannières catégories — 5 colonnes */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0', margin: '24px 32px' }}>
                {categories.map((cat, i) => (
                    <div
                        key={i}
                        onClick={() => navigate(`/categorie/${cat.id}`)}
                        style={{
                            background: `linear-gradient(135deg, ${cat.color}99, ${cat.color}44)`,
                            padding: '32px 16px', cursor: 'pointer',
                            borderRight: i < 4 ? '1px solid #ddd' : 'none',
                            transition: 'opacity 0.2s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                    >
                        <h2 style={{ margin: '0 0 8px', fontSize: '18px', color: '#2a2a2a' }}>{cat.name}</h2>
                        <p style={{ margin: 0, fontSize: '12px', color: '#555', letterSpacing: '1px' }}>VOIR →</p>
                    </div>
                ))}
            </div>

            <div style={{ padding: '0 32px 32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h2 style={{ color: '#3b3228', borderBottom: '2px solid #c9a84c', paddingBottom: '8px', display: 'inline-block', margin: 0 }}>
                        Produits en vedette
                    </h2>
                    <span
                        onClick={() => navigate('/produits')}
                        style={{ color: '#c9a84c', cursor: 'pointer', textDecoration: 'underline', fontSize: '14px' }}
                    >
                        Voir tous les produits →
                    </span>
                </div>

                {featuredProducts.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '48px', color: '#888' }}>
                        <p style={{ fontSize: '16px' }}>Aucun produit en vedette pour le moment.</p>
                        <p style={{ fontSize: '13px' }}>L'admin peut définir des produits en vedette depuis le dashboard.</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginTop: '16px' }}>
                        {featuredProducts.map(p => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Catalogue;