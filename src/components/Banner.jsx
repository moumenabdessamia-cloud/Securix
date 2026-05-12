import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Banner() {
    const navigate = useNavigate();
    const [time, setTime] = useState({ days: 2, hours: 10, mins: 34, secs: 60 });

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(prev => {
                let { days, hours, mins, secs } = prev;
                secs--;
                if (secs < 0) { secs = 59; mins--; }
                if (mins < 0) { mins = 59; hours--; }
                if (hours < 0) { hours = 23; days--; }
                if (days < 0) { days = 0; hours = 0; mins = 0; secs = 0; }
                return { days, hours, mins, secs };
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div style={{
            position: 'relative',
            height: '420px',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
        }}>
            {/* Image de fond */}
            <img
                src="/banner.jpg"
                alt="SECURIX EPI"
                style={{
                    position: 'absolute',
                    top: 0, left: 0,
                    width: '100%', height: '100%',
                    objectFit: 'cover',
                    filter: 'brightness(0.4)',
                }}
                onError={e => {
                    e.target.style.display = 'none';
                    e.target.parentElement.style.background = 'linear-gradient(135deg, #1a3a6b, #3b3228)';
                }}
            />

            {/* Contenu par dessus l'image */}
            <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', color: 'white', padding: '0 32px' }}>

                {/* Badge */}
                <div style={{ display: 'inline-block', background: '#e67e22', color: 'white', padding: '4px 16px', borderRadius: '20px', fontSize: '12px', fontWeight: '600', letterSpacing: '2px', marginBottom: '16px' }}>
                    OFFRE DE LA SEMAINE
                </div>

                {/* Titre */}
                <h1 style={{ fontSize: '42px', fontWeight: 'bold', margin: '0 0 8px', letterSpacing: '3px', textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
                    SECURIX EPI
                </h1>
                <p style={{ fontSize: '16px', color: '#e0d9d0', margin: '0 0 24px', letterSpacing: '1px' }}>
                    Équipements de Protection Individuelle Certifiés
                </p>

                {/* Compte à rebours */}
                <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginBottom: '28px' }}>
                    {[
                        { val: time.days, label: 'JOURS' },
                        { val: time.hours, label: 'HEURES' },
                        { val: time.mins, label: 'MINS' },
                        { val: time.secs, label: 'SECS' },
                    ].map((item, i) => (
                        <div key={i} style={{ background: 'rgba(201, 168, 76, 0.9)', borderRadius: '8px', padding: '12px 16px', minWidth: '70px' }}>
                            <div style={{ fontSize: '28px', fontWeight: 'bold', lineHeight: 1 }}>
                                {String(item.val).padStart(2, '0')}
                            </div>
                            <div style={{ fontSize: '10px', marginTop: '4px', letterSpacing: '1px' }}>{item.label}</div>
                        </div>
                    ))}
                </div>

                <p style={{ fontSize: '14px', color: '#e0d9d0', margin: '0 0 24px', letterSpacing: '1px' }}>
                    NOUVEAUX ÉQUIPEMENTS JUSQU'À 50% DE RÉDUCTION
                </p>

                <button
                    onClick={() => navigate('/offres')}
                    style={{ padding: '14px 40px', background: '#c9a84c', color: 'white', border: 'none', borderRadius: '30px', cursor: 'pointer', fontWeight: '600', fontSize: '14px', letterSpacing: '2px', boxShadow: '0 4px 15px rgba(201,168,76,0.4)' }}
                >
                    VOIR MAINTENANT
                </button>
            </div>
        </div>
    );
}

export default Banner;