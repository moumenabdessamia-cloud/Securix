import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

const categoriesNames = {
    1: 'Casques', 2: 'Gants', 3: 'Chaussures', 4: 'Gilets', 5: 'Lunettes'
};

function Categorie() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);

    useEffect(() => {
        api.get(`/products/category/${id}`).then(res => setProducts(res.data));
    }, [id]);

    return (
        <div style={{ padding: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                <span onClick={() => navigate('/')}
                    style={{ color: '#c9a84c', cursor: 'pointer', fontSize: '14px' }}>
                    ← Accueil
                </span>
                <h1 style={{ color: '#3b3228', margin: 0 }}>
                    {categoriesNames[id] || 'Catégorie'}
                </h1>
            </div>
            {products.length === 0 ? (
                <p style={{ color: '#888' }}>Aucun produit dans cette catégorie.</p>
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

export default Categorie;