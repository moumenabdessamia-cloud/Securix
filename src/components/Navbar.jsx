import { useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

function Navbar() {
    const navigate = useNavigate();
    const { cart } = useCart();
    const location = useLocation(); // Pour savoir sur quelle page on est

    // État pour la recherche
    const [searchTerm, setSearchTerm] = useState('');

    // Fonction pour gérer la soumission de la recherche
    const handleSearch = (e) => {
        e.preventDefault(); // Empêche le rechargement de la page
        if (searchTerm.trim()) {
            navigate(`/produits?search=${searchTerm}`);
        }
    };

    // Fonction de style dynamique pour les liens (Soulignement si actif)
    const navLinkStyle = (path) => ({
        cursor: 'pointer',
        color: location.pathname === path ? '#0F172A' : '#475569',
        fontWeight: location.pathname === path ? '700' : '500',
        borderBottom: location.pathname === path ? '2px solid #F97316' : 'none',
        paddingBottom: '2px',
        transition: 'all 0.3s'
    });

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('isAdmin');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const user = JSON.parse(localStorage.getItem('user') || 'null');

    return (
        // NAVBAR UNIQUE : Moderne, Blanche, Collante en haut
        <nav style={{
            backgroundColor: '#FFFFFF',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', // Ombre douce
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            padding: '0.8rem 2rem' // Espacement intérieur
        }}>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                
                {/* 1. LOGO (Gauche) */}
                <div onClick={() => navigate('/')} style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '1.6rem', fontWeight: '800', color: '#0F172A', letterSpacing: '1px' }}>SECURIX</span>
                    <span style={{ fontSize: '0.75rem', color: '#64748B', letterSpacing: '2px', textTransform: 'uppercase' }}>Solutions de Sécurité</span>
                </div>

                {/* 2. LIENS (Centre) avec style dynamique */}
                <div style={{ display: 'flex', gap: '30px' }}>
                    <span onClick={() => navigate('/')} style={navLinkStyle('/')}>Accueil</span>
                    <span onClick={() => navigate('/produits')} style={navLinkStyle('/produits')}>Produits</span>
                    <span onClick={() => navigate('/offres')} style={navLinkStyle('/offres')}>Offres</span>
                    <span onClick={() => navigate('/apropos')} style={navLinkStyle('/apropos')}>À propos</span>
                </div>

                {/* 3. RECHERCHE & ACTIONS (Droite) */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    
                    {/* Barre de recherche fonctionnelle */}
                    <form onSubmit={handleSearch} style={{ display: 'flex' }}>
                        <input
                            type="text"
                            placeholder="Rechercher..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ padding: '8px 12px', border: '1px solid #E2E8F0', borderRadius: '6px 0 0 6px', outline: 'none', fontSize: '14px', width: '200px' }}
                        />
                        <button type="submit" style={{ padding: '8px 12px', background: '#0F172A', color: 'white', border: '1px solid #0F172A', borderRadius: '0 6px 6px 0', cursor: 'pointer' }}>
                            🔍
                        </button>
                    </form>

                    {/* Panier avec badge */}
                    <div onClick={() => navigate('/panier')} style={{ cursor: 'pointer', position: 'relative', fontSize: '1.4rem', color: '#0F172A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        🛒
                        {cart.length > 0 && (
                            <span style={{
                                position: 'absolute', top: '-2px', right: '-6px',
                                background: '#F97316', // Orange Sécurité
                                color: 'white', 
                                borderRadius: '50%',
                                width: '18px', height: '18px', fontSize: '11px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid white'
                            }}>
                                {cart.length}
                            </span>
                        )}
                    </div>

                    {/* Gestion Utilisateur (Login / Déconnexion) */}
                    {localStorage.getItem('token') ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderLeft: '1px solid #E2E8F0', paddingLeft: '15px' }}>
                            <span onClick={() => navigate('/profil')} style={{ cursor: 'pointer', color: '#0F172A', fontWeight: '600', fontSize: '0.9rem' }}>
                                {user ? user.name.split(' ')[0] : 'Compte'}
                            </span>
                            <button onClick={handleLogout} style={{ padding: '6px 12px', background: '#EF4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}>
                                Déconnexion
                            </button>
                        </div>
                    ) : (
                        <div onClick={() => navigate('/login')} style={{ cursor: 'pointer', color: '#0F172A', fontWeight: '600', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                            <span>👤</span> Connexion
                        </div>
                    )}
                </div>

            </div>
        </nav>
    );
}

export default Navbar;