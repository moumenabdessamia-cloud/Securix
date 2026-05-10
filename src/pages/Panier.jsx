import { useCart } from '../context/CartContext';
import { useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

function Panier() {
    const { cart, removeFromCart, updateQuantity } = useCart();
    const navigate = useNavigate();

    const total = cart.reduce((sum, p) => sum + parseFloat(p.product_price) * p.quantity, 0);

    const handleCommande = async () => {
    try {
        await api.post('/orders', {
            products: cart.map(p => ({
                id: p.id,
                quantity: p.quantity  // ← quantité réelle du panier
            }))
        });
        alert('Commande passée avec succès !');
        navigate('/');
    } catch {
        alert('Vous devez être connecté pour commander');
        navigate('/login');
    }
};

    if (cart.length === 0) {
        return (
            <div style={{ textAlign: 'center', marginTop: '80px' }}>
                <h2>Votre panier est vide</h2>
                <button
                    onClick={() => navigate('/')}
                    style={{ padding: '10px 24px', marginTop: '16px', background: '#3b3228', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    Retour au catalogue
                </button>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '900px', margin: '40px auto', padding: '0 16px' }}>
            <div style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden' }}>

                {/* Header tableau */}
                <div style={{ background: '#c9a84c', padding: '14px 20px', display: 'grid', gridTemplateColumns: '80px 2fr 1fr 1fr 1fr 100px', gap: '16px', alignItems: 'center' }}>
                    <span style={{ color: 'white', fontWeight: '600', fontSize: '14px' }}>Image</span>
                    <span style={{ color: 'white', fontWeight: '600', fontSize: '14px' }}>Nom du produit</span>
                    <span style={{ color: 'white', fontWeight: '600', fontSize: '14px' }}>Quantité</span>
                    <span style={{ color: 'white', fontWeight: '600', fontSize: '14px' }}>Prix unitaire</span>
                    <span style={{ color: 'white', fontWeight: '600', fontSize: '14px' }}>Total</span>
                    <span style={{ color: 'white', fontWeight: '600', fontSize: '14px' }}>Action</span>
                </div>

                {/* Lignes produits */}
                {cart.map((product, index) => (
                    <div
                        key={index}
                        style={{
                            display: 'grid',
                            gridTemplateColumns: '80px 2fr 1fr 1fr 1fr 100px',
                            gap: '16px',
                            alignItems: 'center',
                            padding: '16px 20px',
                            borderBottom: '1px solid #eee',
                            background: index % 2 === 0 ? 'white' : '#fafafa'
                        }}
                    >
                        {/* Image */}
                        <div style={{ width: '70px', height: '70px', background: '#f5f0e8', borderRadius: '6px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <img
                                src={`http://localhost:8000/storage/${product.product_image}`}
                                alt={product.product_title}
                                style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                                onError={e => e.target.style.display = 'none'}
                            />
                        </div>

                        {/* Nom */}
                        <span style={{ fontSize: '14px', color: '#2a2a2a', fontWeight: '500' }}>
                            {product.product_title}
                        </span>

                        {/* Quantité */}
                        <input
                            type="number"
                            min="1"
                            max={product.stock_qty}
                            value={product.quantity}
                            onChange={e => updateQuantity(product.id, parseInt(e.target.value))}
                            style={{
                                width: '60px',
                                padding: '6px 10px',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                fontSize: '14px',
                                textAlign: 'center'
                            }}
                        />

                        {/* Prix unitaire */}
                        <span style={{ fontSize: '14px', color: '#555' }}>
                            {parseFloat(product.product_price).toFixed(2)} MAD
                        </span>

                        {/* Total ligne */}
                        <span style={{ fontSize: '14px', fontWeight: '600', color: '#2a2a2a' }}>
                            {(parseFloat(product.product_price) * product.quantity).toFixed(2)} MAD
                        </span>

                        {/* Actions */}
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <button
                                onClick={() => removeFromCart(product.id)}
                                style={{ padding: '6px 10px', background: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' }}
                                title="Supprimer"
                            >
                                🗑
                            </button>
                            <button
                                style={{ padding: '6px 10px', background: '#7a9e7e', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' }}
                                title="Confirmer"
                            >
                                ✔
                            </button>
                        </div>
                    </div>
                ))}

                {/* Footer total + bouton */}
                <div style={{ padding: '20px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '24px', background: 'white' }}>
                    <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#2a2a2a' }}>
                        Total : {total.toFixed(2)} MAD
                    </span>
                    <button
                        onClick={handleCommande}
                        style={{
                            padding: '12px 28px',
                            background: '#7a9e7e',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontWeight: '600',
                            fontSize: '15px'
                        }}
                    >
                        Commander !
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Panier;