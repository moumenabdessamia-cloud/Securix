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
        { id: 1, name: 'Casques', icon: '👷' },
        { id: 2, name: 'Gants', icon: '🧤' },
        { id: 3, name: 'Chaussures', icon: '👢' },
        { id: 4, name: 'Gilets', icon: '🦺' },
        { id: 5, name: 'Lunettes', icon: '👓' },
    ];

    return (
        <div>
            {/* SECTION CATÉGORIES - Style "Safety Premium" */}
            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(5, 1fr)', 
                gap: '20px', 
                padding: '40px 32px', // Un peu d'espace autour
                backgroundColor: '#F8FAFC' // Gris très clair pour différencier la section
            }}>
                {categories.map((cat, i) => (
                    <div
                        key={i}
                        onClick={() => navigate(`/categorie/${cat.id}`)}
                        style={{
                            background: '#FFFFFF',
                            padding: '24px 16px',
                            cursor: 'pointer',
                            borderRadius: '10px', // Coins arrondis
                            border: '1px solid #E2E8F0', // Bordure grise fine
                            textAlign: 'center',
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = '#F97316'; // Bordure Orange au survol
                            e.currentTarget.style.transform = 'translateY(-5px)'; // Effet "monter"
                            e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = '#E2E8F0';
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    >
                        {/* Icône (Emoji) */}
                        <span style={{ fontSize: '2.5rem' }}>{cat.icon}</span>
                        
                        {/* Nom de la catégorie */}
                        <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: '700', color: '#1E293B' }}>
                            {cat.name}
                        </h3>
                        
                        {/* Lien subtil */}
                        <span style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: '600' }}>
                            Voir la gamme →
                        </span>
                    </div>
                ))}
            </div>

            <div style={{ padding: '0 32px 64px' }}>
                
                {/* TITRE SECTION - Nouveau thème */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px', borderBottom: '1px solid #E2E8F0', paddingBottom: '16px' }}>
                    <div>
                        <h2 style={{ 
                            color: '#0F172A', // Bleu Nuit
                            fontSize: '1.8rem', 
                            fontWeight: '800', 
                            margin: 0,
                            letterSpacing: '-0.5px'
                        }}>
                            Produits en vedette
                        </h2>
                        <p style={{ margin: '4px 0 0', color: '#64748B', fontSize: '0.9rem' }}>
                            Notre sélection d'équipements certifiés pour vos chantiers.
                        </p>
                    </div>
                    
                    <button 
                        onClick={() => navigate('/produits')}
                        style={{
                            background: 'transparent',
                            border: '1px solid #0F172A',
                            color: '#0F172A',
                            padding: '10px 20px',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontWeight: '600',
                            fontSize: '0.9rem',
                            transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = '#0F172A';
                            e.currentTarget.style.color = 'white';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = '#0F172A';
                        }}
                    >
                        Voir tout le catalogue
                    </button>
                </div>

                {/* GRILLE PRODUITS */}
                {featuredProducts.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '48px', background: '#F8FAFC', borderRadius: '12px', border: '1px dashed #CBD5E1' }}>
                        <p style={{ fontSize: '16px', color: '#64748B', fontWeight: '500' }}>Aucun produit en vedette pour le moment.</p>
                        <p style={{ fontSize: '13px', color: '#94A3B8', marginTop: '8px' }}>L'administrateur peut définir des produits en vedette depuis le tableau de bord.</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px', marginTop: '16px' }}>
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