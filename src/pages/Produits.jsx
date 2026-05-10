import { useEffect, useState } from 'react';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

function Produits() {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState('');

    useEffect(() => {
        api.get('/products').then(res => setProducts(res.data));
    }, []);

    const filtered = products.filter(p =>
        p.product_title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div style={{ padding: '32px' }}>
            <h1 style={{ color: '#3b3228', marginBottom: '24px' }}>Tous nos EPI</h1>

            <input
                type="text"
                placeholder="Rechercher un produit..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ padding: '10px 20px', width: '300px', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '24px', fontSize: '14px' }}
            />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
                {filtered.map(p => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </div>
        </div>
    );
}

export default Produits;