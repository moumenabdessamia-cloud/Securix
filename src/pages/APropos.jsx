function APropos() {
    return (
        <div style={{ maxWidth: '900px', margin: '48px auto', padding: '0 32px' }}>

            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                <img src="/logo.png" alt="Securix" style={{ height: '120px', objectFit: 'contain', marginBottom: '16px' }} />
                <h1 style={{ fontSize: '32px', color: '#1a3a6b', margin: '0 0 8px', letterSpacing: '3px' }}>SECURIX</h1>
                <p style={{ fontSize: '14px', color: '#e67e22', letterSpacing: '2px', margin: 0, fontWeight: '600' }}>
                    TECH-INDUSTRIAL SOLUTIONS
                </p>
            </div>

            {/* Description */}
            <div style={{ background: 'white', border: '1px solid #eee', borderRadius: '12px', padding: '32px', marginBottom: '24px' }}>
                <h2 style={{ color: '#1a3a6b', fontSize: '20px', marginBottom: '16px', borderBottom: '2px solid #e67e22', paddingBottom: '8px', display: 'inline-block' }}>
                    Qui sommes-nous ?
                </h2>
                <p style={{ color: '#555', lineHeight: '1.8', fontSize: '15px' }}>
                    <strong>SECURIX</strong> est une entreprise spécialisée dans la vente et la distribution
                    d'Équipements de Protection Individuelle (EPI) destinés aux professionnels de l'industrie,
                    du bâtiment et des services. Nous proposons une gamme complète de produits certifiés
                    pour garantir la sécurité de vos équipes sur le terrain.
                </p>
                <p style={{ color: '#555', lineHeight: '1.8', fontSize: '15px', marginTop: '12px' }}>
                    Notre mission est d'offrir des solutions de sécurité innovantes, fiables et accessibles
                    à toutes les entreprises, quelle que soit leur taille.
                </p>
            </div>

            {/* Nos produits */}
            <div style={{ background: 'white', border: '1px solid #eee', borderRadius: '12px', padding: '32px', marginBottom: '24px' }}>
                <h2 style={{ color: '#1a3a6b', fontSize: '20px', marginBottom: '20px', borderBottom: '2px solid #e67e22', paddingBottom: '8px', display: 'inline-block' }}>
                    Nos produits
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                    {[
                        { icon: '⛑️', name: 'Casques de sécurité', desc: 'Protection crânienne certifiée' },
                        { icon: '🧤', name: 'Gants de protection', desc: 'Anti-coupure, thermiques, chimiques' },
                        { icon: '👟', name: 'Chaussures de sécurité', desc: 'Anti-perforation, embout acier' },
                        { icon: '🦺', name: 'Gilets haute visibilité', desc: 'Conformes aux normes EN 471' },
                        { icon: '🥽', name: 'Lunettes de protection', desc: 'Anti-UV, anti-projection' },
                        { icon: '🛡️', name: 'Équipements complets', desc: 'Solutions sur mesure' },
                    ].map((item, i) => (
                        <div key={i} style={{ background: '#f8f9fa', borderRadius: '8px', padding: '16px', textAlign: 'center' }}>
                            <div style={{ fontSize: '32px', marginBottom: '8px' }}>{item.icon}</div>
                            <p style={{ fontSize: '13px', fontWeight: '600', color: '#1a3a6b', margin: '0 0 4px' }}>{item.name}</p>
                            <p style={{ fontSize: '12px', color: '#888', margin: 0 }}>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Nos valeurs */}
            <div style={{ background: 'white', border: '1px solid #eee', borderRadius: '12px', padding: '32px', marginBottom: '24px' }}>
                <h2 style={{ color: '#1a3a6b', fontSize: '20px', marginBottom: '20px', borderBottom: '2px solid #e67e22', paddingBottom: '8px', display: 'inline-block' }}>
                    Nos valeurs
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                    {[
                        { icon: '✅', title: 'Qualité', desc: 'Produits certifiés aux normes européennes et internationales' },
                        { icon: '⚡', title: 'Réactivité', desc: 'Livraison rapide et service client disponible' },
                        { icon: '💡', title: 'Innovation', desc: 'Solutions technologiques pour la gestion de vos EPI' },
                    ].map((item, i) => (
                        <div key={i} style={{ textAlign: 'center', padding: '16px' }}>
                            <div style={{ fontSize: '36px', marginBottom: '12px' }}>{item.icon}</div>
                            <p style={{ fontSize: '15px', fontWeight: '600', color: '#1a3a6b', margin: '0 0 8px' }}>{item.title}</p>
                            <p style={{ fontSize: '13px', color: '#888', margin: 0, lineHeight: '1.6' }}>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Contact & Localisation */}
            <div style={{ background: '#1a3a6b', borderRadius: '12px', padding: '32px', color: 'white' }}>
                <h2 style={{ fontSize: '20px', marginBottom: '24px', borderBottom: '2px solid #e67e22', paddingBottom: '8px', display: 'inline-block' }}>
                    Nous contacter
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                            <span style={{ fontSize: '20px' }}>📍</span>
                            <div>
                                <p style={{ margin: '0 0 4px', fontWeight: '600', color: '#e67e22' }}>Adresse</p>
                                <p style={{ margin: 0, fontSize: '14px', color: '#ccc', lineHeight: '1.6' }}>
                                    Route d'Azemmour, Nationale N°1<br />
                                    ELHAOUZIA, El Jadida 24002<br />
                                    Maroc
                                </p>
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <span style={{ fontSize: '20px' }}>📞</span>
                            <div>
                                <p style={{ margin: '0 0 4px', fontWeight: '600', color: '#e67e22' }}>Téléphone</p>
                                <p style={{ margin: 0, fontSize: '14px', color: '#ccc' }}>+212 600-000000</p>
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <span style={{ fontSize: '20px' }}>✉️</span>
                            <div>
                                <p style={{ margin: '0 0 4px', fontWeight: '600', color: '#e67e22' }}>Email</p>
                                <p style={{ margin: 0, fontSize: '14px', color: '#ccc' }}>contact@securix.ma</p>
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <span style={{ fontSize: '20px' }}>🕐</span>
                            <div>
                                <p style={{ margin: '0 0 4px', fontWeight: '600', color: '#e67e22' }}>Horaires</p>
                                <p style={{ margin: 0, fontSize: '14px', color: '#ccc' }}>Lun — Ven : 8h00 — 18h00</p>
                            </div>
                        </div>
                    </div>

                    {/* Carte Google Maps */}
                    <div style={{ borderRadius: '8px', overflow: 'hidden', minHeight: '250px' }}>
                        <iframe
                            title="Localisation Securix"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.5!2d-8.506!3d33.254!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDE1JzE0LjQiTiA4wrAzMCcyMS42Ilc!5e0!3m2!1sfr!2sma!4v1620000000000!5m2!1sfr!2sma"
                            width="100%"
                            height="250"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default APropos;