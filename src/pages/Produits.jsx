import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom'; // Import nécessaire pour lire l'URL
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

function Produits() {
    const [searchParams] = useSearchParams(); // Permet de lire ?search=...
    const [products, setProducts] = useState([]);
    
    // On récupère le terme de recherche depuis l'URL, ou vide
    const searchFromUrl = searchParams.get('search') || '';
    const [search, setSearch] = useState(searchFromUrl);

    useEffect(() => {
        api.get('/products').then(res => setProducts(res.data));
    }, []);

    // Effet : Si l'URL change (ex: on clique sur "Produits" dans la Navbar qui a une recherche), on met à jour l'input
    useEffect(() => {
        setSearch(searchFromUrl);
    }, [searchFromUrl]);

    const filtered = products.filter(p =>
        p.product_title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div style={{ padding: '40px 32px', background: '#F8FAFC', minHeight: '100vh' }}>
            
            {/* Titre mis à jour */}
            <h1 style={{ color: '#0F172A', marginBottom: '24px', fontSize: '2rem', fontWeight: '800' }}>
                Tous nos Équipements
            </h1>

            {/* Barre de recherche sur la page (Style Modernisé) */}
            <input
                type="text"
                placeholder="Rechercher un produit..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{
                    padding: '12px 20px',
                    width: '100%',
                    maxWidth: '400px',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    marginBottom: '32px',
                    fontSize: '16px',
                    outline: 'none',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                    transition: 'border-color 0.2s'
                }}
                onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
            />

            {/* Grille Responsive : s'adapte si écran large ou petit */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '32px' }}>
                {filtered.length > 0 ? (
                    filtered.map(p => (
                        <ProductCard key={p.id} product={p} />
                    ))
                ) : (
                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', color: '#64748B' }}>
                        Aucun produit ne correspond à votre recherche "{search}".
                    </div>
                )}
            </div>
        </div>
    );
}

export default Produits;