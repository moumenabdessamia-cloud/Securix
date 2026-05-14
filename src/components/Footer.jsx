import { useNavigate } from 'react-router-dom';

function Footer() {
    const navigate = useNavigate();

    return (
        <footer style={{ 
            background: '#0F172A', // Bleu Nuit (Pro & Moderne)
            color: '#94A3B8',     // Gris clair pour le texte
            padding: '60px 64px 30px', 
            marginTop: '80px',
            borderTop: '5px solid #F97316' // Trait orange en haut
        }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px', marginBottom: '40px' }}>

                {/* À Propos */}
                <div>
                    <h3 style={{ color: '#F97316', marginBottom: '24px', fontSize: '16px', fontWeight: '700', letterSpacing: '1px' }}>À PROPOS</h3>
                    <p style={{ color: '#CBD5E1', fontSize: '14px', lineHeight: '1.8', margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span>📍</span> Route d'Azemmour, El Jadida, Maroc
                    </p>
                    <p style={{ color: '#CBD5E1', fontSize: '14px', margin: '0 0 8px' }}>
                        <span>📞</span> +212 646361880
                    </p>
                    <p style={{ color: '#CBD5E1', fontSize: '14px', margin: 0 }}>
                        <span>✉</span> moumenabdessamia@gmail.com
                    </p>
                </div>

                {/* Catégories */}
                <div>
                    <h3 style={{ color: '#F97316', marginBottom: '24px', fontSize: '16px', fontWeight: '700', letterSpacing: '1px' }}>CATÉGORIES</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {[
                            { name: 'Casques de sécurité', id: 1 },
                            { name: 'Gants de protection', id: 2 },
                            { name: 'Chaussures de sécurité', id: 3 },
                            { name: 'Gilets haute visibilité', id: 4 },
                            { name: 'Lunettes de protection', id: 5 },
                        ].map((cat, i) => (
                            <span key={i}
                                onClick={() => navigate(`/categorie/${cat.id}`)}
                                style={{ color: '#CBD5E1', fontSize: '14px', cursor: 'pointer', transition: 'color 0.2s' }}
                                onMouseEnter={e => e.target.style.color = '#F97316'} // Devient orange au survol
                                onMouseLeave={e => e.target.style.color = '#CBD5E1'}
                            >
                                → {cat.name}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Services */}
                <div>
                    <h3 style={{ color: '#F97316', marginBottom: '24px', fontSize: '16px', fontWeight: '700', letterSpacing: '1px' }}>SERVICES</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {[
                            { name: 'Panier', path: '/panier' },
                            { name: 'À propos', path: '/apropos' },
                            { name: 'Contactez-nous', path: '/apropos' },
                            { name: 'Offres', path: '/offres' },
                            { name: 'Tous les produits', path: '/produits' },
                        ].map((item, i) => (
                            <span key={i}
                                onClick={() => navigate(item.path)}
                                style={{ color: '#CBD5E1', fontSize: '14px', cursor: 'pointer', transition: 'color 0.2s' }}
                                onMouseEnter={e => e.target.style.color = '#F97316'}
                                onMouseLeave={e => e.target.style.color = '#CBD5E1'}
                            >
                                → {item.name}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Réseaux sociaux */}
                <div>
                    <h3 style={{ color: '#F97316', marginBottom: '24px', fontSize: '16px', fontWeight: '700', letterSpacing: '1px' }}>SUIVEZ-NOUS</h3>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        {[
                            { label: 'f', url: 'https://facebook.com' },
                            { label: 'in', url: 'https://linkedin.com' },
                            { label: 'tw', url: 'https://twitter.com' },
                            { label: 'yt', url: 'https://youtube.com' },
                        ].map((icon, i) => (
                            <div key={i}
                                onClick={() => window.open(icon.url, '_blank')}
                                style={{ 
                                    width: '36px', height: '36px', 
                                    borderRadius: '50%', // Cercle parfait
                                    border: '1px solid #475569', // Bordure grise
                                    color: '#F97316', // Lettre orange
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', 
                                    cursor: 'pointer', fontWeight: 'bold', fontSize: '14px',
                                    transition: 'all 0.3s'
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.background = '#F97316';
                                    e.currentTarget.style.color = 'white';
                                    e.currentTarget.style.borderColor = '#F97316';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.background = 'transparent';
                                    e.currentTarget.style.color = '#F97316';
                                    e.currentTarget.style.borderColor = '#475569';
                                }}
                            >
                                {icon.label}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div style={{ borderTop: '1px solid #334155', paddingTop: '24px', textAlign: 'center' }}>
                <p style={{ color: '#64748B', fontSize: '13px', margin: 0 }}>
                    © 2024 SECURIX Solutions de Sécurité — Tous droits réservés
                </p>
            </div>
        </footer>
    );
}

export default Footer;