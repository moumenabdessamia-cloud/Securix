import { useEffect, useState } from 'react';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

function Offres() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        api.get('/products/on-sale').then(res => setProducts(res.data));
    }, []);

    return (
        <div style={{ padding: '32px' }}>
            <h1 style={{ color: '#3b3228', marginBottom: '8px' }}>🔥 Offres de la semaine</h1>
            <p style={{ color: '#888', marginBottom: '24px' }}>Profitez de nos meilleures offres !</p>
            {products.length === 0 ? (
                <p style={{ color: '#888' }}>Aucune offre disponible pour le moment.</p>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
                    {products.map(p => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Offres;