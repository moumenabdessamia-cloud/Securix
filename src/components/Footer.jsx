function Footer() {
    return (
        <footer style={{ background: '#3b3228', color: 'white', padding: '48px 64px 24px', marginTop: '60px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px', marginBottom: '32px' }}>

                {/* About Us */}
                <div>
                    <h3 style={{ color: 'white', marginBottom: '16px', fontSize: '16px', letterSpacing: '1px' }}>À PROPOS</h3>
                    <p style={{ color: '#bbb', fontSize: '13px', lineHeight: '1.8', margin: '0 0 12px' }}>
                        📍 Route d'Azemmour, Casablanca, Maroc
                    </p>
                    <p style={{ color: '#bbb', fontSize: '13px', margin: '0 0 8px' }}>
                        📞 +212 600-000000
                    </p>
                    <p style={{ color: '#bbb', fontSize: '13px', margin: 0 }}>
                        ✉ contact@epi-shop.ma
                    </p>
                </div>

                {/* Catégories */}
                <div>
                    <h3 style={{ color: 'white', marginBottom: '16px', fontSize: '16px', letterSpacing: '1px' }}>CATÉGORIES</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {['Casques de sécurité', 'Gants de protection', 'Chaussures de sécurité', 'Gilets haute visibilité', 'Lunettes de protection'].map((cat, i) => (
                            <span key={i} style={{ color: '#bbb', fontSize: '13px', cursor: 'pointer' }}
                                onMouseEnter={e => e.target.style.color = '#c9a84c'}
                                onMouseLeave={e => e.target.style.color = '#bbb'}
                            >
                                {cat}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Services */}
                <div>
                    <h3 style={{ color: 'white', marginBottom: '16px', fontSize: '16px', letterSpacing: '1px' }}>SERVICES</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {['Panier', 'À propos', 'Contactez-nous', 'Politique de retour', 'FAQ'].map((item, i) => (
                            <span key={i} style={{ color: '#bbb', fontSize: '13px', cursor: 'pointer' }}
                                onMouseEnter={e => e.target.style.color = '#c9a84c'}
                                onMouseLeave={e => e.target.style.color = '#bbb'}
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Réseaux sociaux */}
                <div>
                    <h3 style={{ color: 'white', marginBottom: '16px', fontSize: '16px', letterSpacing: '1px' }}>RÉSEAUX SOCIAUX</h3>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        {['f', 'in', 'tw', 'yt'].map((icon, i) => (
                            <div key={i} style={{
                                width: '40px', height: '40px',
                                background: 'white', color: '#3b3228',
                                borderRadius: '4px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                cursor: 'pointer', fontWeight: 'bold', fontSize: '14px'
                            }}
                                onMouseEnter={e => e.currentTarget.style.background = '#c9a84c'}
                                onMouseLeave={e => e.currentTarget.style.background = 'white'}
                            >
                                {icon}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Ligne de séparation */}
            <div style={{ borderTop: '1px solid #555', paddingTop: '20px', textAlign: 'center' }}>
                <p style={{ color: '#888', fontSize: '13px', margin: 0 }}>
                    © 2026 EPI Shop — Tous droits réservés
                </p>
            </div>
        </footer>
    );
}

export default Footer;