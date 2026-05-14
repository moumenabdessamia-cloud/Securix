import { useNavigate } from 'react-router-dom';

function Banner() {
    const navigate = useNavigate();

    return (
        <div style={{
            position: 'relative',
            height: '420px',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#0F172A' // Bleu Nuit par défaut si l'image ne charge pas
        }}>
            {/* Image de fond */}
            <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop"
                alt="SECURIX EPI"
                style={{
                    position: 'absolute',
                    top: 0, left: 0,
                    width: '100%', height: '100%',
                    objectFit: 'cover',
                    filter: 'brightness(0.35)' // Assombrit un peu plus l'image pour le texte
                }}
                onError={e => {
                    e.target.style.display = 'none';
                    // Fallback si pas d'image : Fond bleu dégradé
                    e.target.parentElement.style.background = 'linear-gradient(135deg, #0F172A, #334155)';
                }}
            />

            {/* Contenu par dessus l'image */}
            <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', color: 'white', padding: '0 32px' }}>

                {/* Badge "Professionnel" (Remplace "Offre de la semaine") */}
                <div style={{ 
                    display: 'inline-block', 
                    background: 'rgba(255, 255, 255, 0.1)', 
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    color: '#F97316', // Texte Orange
                    padding: '6px 20px', 
                    borderRadius: '50px', 
                    fontSize: '12px', 
                    fontWeight: '700', 
                    letterSpacing: '2px', 
                    marginBottom: '20px',
                    textTransform: 'uppercase'
                }}>
                    Expertise & Conformité
                </div>

                {/* Titre Principal */}
                <h1 style={{ 
                    fontSize: '3rem', // Titre plus grand
                    fontWeight: '800', 
                    margin: '0 0 16px', 
                    letterSpacing: '1px', 
                    lineHeight: 1.2,
                    textShadow: '0 4px 12px rgba(0,0,0,0.5)' 
                }}>
                    PROTÉGEZ VOS <br/> ÉQUIPES AUJOURD'HUI
                </h1>

                {/* Sous-titre Sérieux */}
                <p style={{ 
                    fontSize: '1.1rem', 
                    color: '#CBD5E1', // Gris clair
                    margin: '0 0 32px', 
                    letterSpacing: '0.5px',
                    maxWidth: '600px',
                    marginLeft: 'auto',
                    marginRight: 'auto'
                }}>
                    Équipements de Protection Individuelle (EPI) certifiés pour l'industrie et le bâtiment. Qualité ISO et EN garantie.
                </p>

                {/* Nouveau Bouton d'Action */}
                <button
                    onClick={() => navigate('/produits')}
                    style={{ 
                        padding: '14px 40px', 
                        background: '#F97316', // Orange Sécurité
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '8px', 
                        cursor: 'pointer', 
                        fontWeight: '700', 
                        fontSize: '16px', 
                        letterSpacing: '1px', 
                        boxShadow: '0 4px 20px rgba(249, 115, 22, 0.4)', // Ombre orange
                        transition: 'all 0.3s'
                    }}
                >
                    DÉCOUVRIR LE CATALOGUE
                </button>

            </div>
        </div>
    );
}

export default Banner;