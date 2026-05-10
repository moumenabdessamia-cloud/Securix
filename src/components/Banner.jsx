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

    const circleStyle = {
        width: '80px', height: '80px', borderRadius: '50%',
        background: '#c9a84c', color: 'white',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
    };

    return (
        <div style={{
            background: 'linear-gradient(135deg, #e8e0d5, #f5f0e8)',
            padding: '60px 32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
        }}>
            <div>
                {/* Compte à rebours */}
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginBottom: '24px' }}>
                    {[
                        { val: time.days, label: 'DAYS' },
                        { val: time.hours, label: 'HOURS' },
                        { val: time.mins, label: 'MINS' },
                        { val: time.secs, label: 'SECS' },
                    ].map((item, i) => (
                        <div key={i} style={circleStyle}>
                            <span style={{ fontSize: '22px', fontWeight: 'bold', lineHeight: 1 }}>
                                {String(item.val).padStart(2, '0')}
                            </span>
                            <span style={{ fontSize: '10px', marginTop: '2px' }}>{item.label}</span>
                        </div>
                    ))}
                </div>

                <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#2a2a2a', margin: '0 0 8px' }}>
                    OFFRE DE LA SEMAINE
                </h2>
                <p style={{ fontSize: '16px', color: '#555', margin: '0 0 24px', letterSpacing: '1px' }}>
                    NOUVEAUX ÉQUIPEMENTS JUSQU'À 50% DE RÉDUCTION
                </p>

                {/* Bouton redirige vers /offres */}
                <button
                    onClick={() => navigate('/offres')}
                    style={{
                        padding: '14px 36px',
                        background: '#c9a84c',
                        color: 'white',
                        border: 'none',
                        borderRadius: '30px',
                        cursor: 'pointer',
                        fontWeight: '600',
                        fontSize: '14px',
                        letterSpacing: '2px',
                    }}
                >
                    VOIR MAINTENANT
                </button>
            </div>
        </div>
    );
}

export default Banner;