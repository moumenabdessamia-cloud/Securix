import { useNavigate } from 'react-router-dom';

function Footer() {
    const navigate = useNavigate();

    return (
        <footer style={{ background: '#3b3228', color: 'white', padding: '48px 64px 24px', marginTop: '60px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px', marginBottom: '32px' }}>

                {/* À Propos */}
                <div>
                    <h3 style={{ color: 'white', marginBottom: '16px', fontSize: '16px', letterSpacing: '1px' }}>À PROPOS</h3>
                    <p style={{ color: '#bbb', fontSize: '13px', lineHeight: '1.8', margin: '0 0 12px' }}>
                        📍 Route d'Azemmour, El Jadida, Maroc
                    </p>
                    <p style={{ color: '#bbb', fontSize: '13px', margin: '0 0 8px' }}>
                        📞 +212 646361880
                        📞 +212 667812797
                        📞 +212 600168259
                    </p>
                    <p style={{ color: '#bbb', fontSize: '13px', margin: 0 }}>
                        ✉ moumenabdessamia@gmail.com
                    </p>
                </div>

                {/* Catégories */}
                <div>
                    <h3 style={{ color: 'white', marginBottom: '16px', fontSize: '16px', letterSpacing: '1px' }}>CATÉGORIES</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {[
                            { name: 'Casques de sécurité', id: 1 },
                            { name: 'Gants de protection', id: 2 },
                            { name: 'Chaussures de sécurité', id: 3 },
                            { name: 'Gilets haute visibilité', id: 4 },
                            { name: 'Lunettes de protection', id: 5 },
                        ].map((cat, i) => (
                            <span key={i}
                                onClick={() => navigate(`/categorie/${cat.id}`)}
                                style={{ color: '#bbb', fontSize: '13px', cursor: 'pointer' }}
                                onMouseEnter={e => e.target.style.color = '#c9a84c'}
                                onMouseLeave={e => e.target.style.color = '#bbb'}
                            >
                                {cat.name}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Services */}
                <div>
                    <h3 style={{ color: 'white', marginBottom: '16px', fontSize: '16px', letterSpacing: '1px' }}>SERVICES</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {[
                            { name: 'Panier', path: '/panier' },
                            { name: 'À propos', path: '/apropos' },
                            { name: 'Contactez-nous', path: '/apropos' },
                            { name: 'Offres de la semaine', path: '/offres' },
                            { name: 'Tous les produits', path: '/produits' },
                        ].map((item, i) => (
                            <span key={i}
                                onClick={() => navigate(item.path)}
                                style={{ color: '#bbb', fontSize: '13px', cursor: 'pointer' }}
                                onMouseEnter={e => e.target.style.color = '#c9a84c'}
                                onMouseLeave={e => e.target.style.color = '#bbb'}
                            >
                                {item.name}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Réseaux sociaux */}
                <div>
                    <h3 style={{ color: 'white', marginBottom: '16px', fontSize: '16px', letterSpacing: '1px' }}>RÉSEAUX SOCIAUX</h3>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        {[
                            { label: 'f', url: 'https://facebook.com' },
                            { label: 'in', url: 'https://linkedin.com' },
                            { label: 'tw', url: 'https://twitter.com' },
                            { label: 'yt', url: 'https://youtube.com' },
                        ].map((icon, i) => (
                            <div key={i}
                                onClick={() => window.open(icon.url, '_blank')}
                                style={{ width: '40px', height: '40px', background: 'white', color: '#3b3228', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' }}
                                onMouseEnter={e => e.currentTarget.style.background = '#c9a84c'}
                                onMouseLeave={e => e.currentTarget.style.background = 'white'}
                            >
                                {icon.label}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div style={{ borderTop: '1px solid #555', paddingTop: '20px', textAlign: 'center' }}>
                <p style={{ color: '#888', fontSize: '13px', margin: 0 }}>
                    © 2026 SECURIX Tech-Industrial Solutions — Tous droits réservés
                </p>
            </div>
        </footer>
    );
}

export default Footer;