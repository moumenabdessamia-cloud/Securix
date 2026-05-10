import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';

function Produit() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const { addToCart } = useCart();

    useEffect(() => {
        api.get(`/products/${id}`).then(res => setProduct(res.data));
    }, [id]);

    if (!product) return <p>Chargement...</p>;

    return (
        <div style={{ maxWidth: '800px', margin: '40px auto', padding: '24px' }}>
            <img
                src={`http://localhost:8000/storage/${product.image}`}
                alt={product.title}
                style={{ width: '100%', borderRadius: '12px' }}
            />
            <h1>{product.title}</h1>
            <p style={{ color: '#666' }}>{product.description}</p>
            <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{product.price} MAD</p>
            <p>Stock disponible : {product.quantity}</p>
            <button
                onClick={() => addToCart(product)}
                style={{ padding: '12px 24px', background: '#1a73e8', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
            >
                Ajouter au panier
            </button>
        </div>
    );
}

export default Produit;