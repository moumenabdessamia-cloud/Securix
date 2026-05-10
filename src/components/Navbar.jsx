import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Navbar() {
    const navigate = useNavigate();
    const { cart } = useCart();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('isAdmin');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const user = JSON.parse(localStorage.getItem('user') || 'null');

    return (
        <>
            {/* Barre supérieure */}
            <div style={{ background: '#5a3e2b', color: 'white', padding: '6px 32px', fontSize: '13px', display: 'flex', gap: '24px' }}>
                <span>📞 +212 600-000000</span>
                <span>✉ contact@epi-shop.ma</span>
                <span>📍 El jadida, Maroc</span>
            </div>

            {/* Header principal */}
            <div style={{ background: '#3b3228', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div onClick={() => navigate('/')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px' }}>
    <img src="/logo.png" alt="Securix" style={{ height: '50px', objectFit: 'contain' }} />
    <div>
        <div style={{ color: 'white', fontSize: '20px', fontWeight: 'bold', letterSpacing: '2px', lineHeight: 1 }}>SECURIX</div>
        <div style={{ color: '#c9a84c', fontSize: '10px', letterSpacing: '1px' }}>TECH-INDUSTRIAL SOLUTIONS</div>
    </div>
</div>

                <div style={{ display: 'flex', gap: '0' }}>
                    <input
                        type="text"
                        placeholder="Rechercher un EPI..."
                        style={{ padding: '10px 20px', width: '320px', border: 'none', borderRadius: '4px 0 0 4px', fontSize: '14px' }}
                    />
                    <button style={{ padding: '10px 20px', background: '#c9a84c', color: 'white', border: 'none', borderRadius: '0 4px 4px 0', cursor: 'pointer', fontWeight: '500' }}>
                        Rechercher
                    </button>
                </div>

                <div style={{ display: 'flex', gap: '24px', alignItems: 'center', color: 'white' }}>
                    <div onClick={() => navigate('/panier')} style={{ cursor: 'pointer', textAlign: 'center' }}>
                        <div style={{ position: 'relative', display: 'inline-block' }}>
                            🛒
                            <span style={{
                                position: 'absolute', top: '-8px', right: '-8px',
                                background: '#c9a84c', color: 'white', borderRadius: '50%',
                                width: '18px', height: '18px', fontSize: '11px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                {cart.length}
                            </span>
                        </div>
                        <div style={{ fontSize: '12px', marginTop: '4px' }}>Panier</div>
                    </div>

                    {localStorage.getItem('token') ? (
                        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                            <div onClick={() => navigate('/profil')} style={{ cursor: 'pointer', textAlign: 'center' }}>
                                <div>👤</div>
                                <div style={{ fontSize: '12px', marginTop: '4px' }}>
                                    {user ? user.name.split(' ')[0] : 'Profil'}
                                </div>
                            </div>
                            <button
                                onClick={handleLogout}
                                style={{ padding: '8px 16px', background: 'white', color: '#3b3228', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '500' }}
                            >
                                Déconnexion
                            </button>
                        </div>
                    ) : (
                        <div onClick={() => navigate('/login')} style={{ cursor: 'pointer', textAlign: 'center' }}>
                            <div>👤</div>
                            <div style={{ fontSize: '12px', marginTop: '4px' }}>Connexion</div>
                        </div>
                    )}
                </div>
            </div>

            {/* Menu navigation */}
            <div style={{ background: 'white', padding: '10px 32px', borderBottom: '2px solid #c9a84c', display: 'flex', gap: '32px' }}>
                <span onClick={() => navigate('/')} style={{ cursor: 'pointer', color: '#c9a84c', fontWeight: '500', borderBottom: '2px solid #c9a84c', paddingBottom: '4px' }}>
                    Accueil
                </span>
                <span onClick={() => navigate('/produits')} style={{ cursor: 'pointer', color: '#555' }}>Tous les produits</span>
                <span onClick={() => navigate('/panier')} style={{ cursor: 'pointer', color: '#555' }}>Panier</span>
               <span onClick={() => navigate('/apropos')} style={{ cursor: 'pointer', color: '#555' }}>À propos</span>
            </div>
        </>
    );
}

export default Navbar;