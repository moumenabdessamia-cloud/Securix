import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

function Profil() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: '', email: '', phone: '', address: '', postcode: '', country: 'MOROCCO'
    });
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('user') || 'null');
        if (!user) { navigate('/login'); return; }
        setForm({
            name: user.name || '',
            email: user.email || '',
            phone: user.phone || '',
            address: user.address || '',
            postcode: user.postcode || '',
            country: user.country || 'MOROCCO',
        });
    }, []);

    const handleSave = async () => {
        try {
            const res = await api.put('/profile', form);
            localStorage.setItem('user', JSON.stringify(res.data));
            setSuccess('Profil mis à jour avec succès !');
        } catch {
            setError('Erreur lors de la mise à jour');
        }
    };

    const inputStyle = {
        width: '100%', padding: '10px', border: '1px solid #ddd',
        borderRadius: '4px', fontSize: '14px', boxSizing: 'border-box', marginTop: '6px',
    };

    return (
        <div style={{ maxWidth: '700px', margin: '40px auto', padding: '0 16px' }}>
            <div style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden' }}>
                <div style={{ background: '#3b3228', color: 'white', padding: '16px 24px', fontSize: '18px', fontWeight: '500', textAlign: 'center' }}>
                    Paramètres du profil
                </div>

                <div style={{ padding: '32px', display: 'flex', gap: '32px', alignItems: 'flex-start' }}>
                    {/* Avatar */}
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: '#f5f0e8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px', border: '2px solid #c9a84c' }}>
                            👤
                        </div>
                    </div>

                    {/* Formulaire */}
                    <div style={{ flex: 1 }}>
                        {success && <p style={{ color: 'green', marginBottom: '16px' }}>{success}</p>}
                        {error && <p style={{ color: 'red', marginBottom: '16px' }}>{error}</p>}

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                            <div>
                                <label style={{ fontSize: '13px', fontWeight: '600', color: '#555' }}>Nom complet</label>
                                <input style={inputStyle} value={form.name}
                                    onChange={e => setForm({ ...form, name: e.target.value })} />
                            </div>
                            <div>
                                <label style={{ fontSize: '13px', fontWeight: '600', color: '#555' }}>Email</label>
                                <input style={inputStyle} value={form.email} disabled
                                    style={{ ...inputStyle, background: '#f5f5f5', color: '#888' }} />
                            </div>
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ fontSize: '13px', fontWeight: '600', color: '#555' }}>Numéro de téléphone</label>
                            <input style={inputStyle} value={form.phone}
                                onChange={e => setForm({ ...form, phone: e.target.value })} />
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ fontSize: '13px', fontWeight: '600', color: '#555' }}>Adresse</label>
                            <input style={inputStyle} value={form.address}
                                onChange={e => setForm({ ...form, address: e.target.value })} />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                            <div>
                                <label style={{ fontSize: '13px', fontWeight: '600', color: '#555' }}>Code postal</label>
                                <input style={inputStyle} value={form.postcode}
                                    onChange={e => setForm({ ...form, postcode: e.target.value })} />
                            </div>
                            <div>
                                <label style={{ fontSize: '13px', fontWeight: '600', color: '#555' }}>Pays</label>
                                <input style={inputStyle} value={form.country}
                                    onChange={e => setForm({ ...form, country: e.target.value })} />
                            </div>
                        </div>

                        <button
                            onClick={handleSave}
                            style={{ width: '100%', padding: '14px', background: '#3b3228', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', fontSize: '15px' }}
                        >
                            Sauvegarder le profil
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Profil;