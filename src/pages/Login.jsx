import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

function Login() {
    const [mode, setMode] = useState('login');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({ email: '', password: '' });

    const [registerData, setRegisterData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        password: '',
        password_confirmation: '',
        phone: '',
        address1: '',
        address2: '',
    });

    const inputStyle = {
        width: '100%',
        padding: '10px 12px',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '14px',
        boxSizing: 'border-box',
        marginTop: '6px',
    };

    const labelStyle = {
        fontSize: '14px',
        fontWeight: '500',
        color: '#2a2a2a',
    };

    const handleLogin = async () => {
        setError('');
        try {
            const res = await api.post('/login', loginData);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('isAdmin', res.data.user.is_admin ? 'true' : 'false');
            localStorage.setItem('user', JSON.stringify(res.data.user));

            if (res.data.user.is_admin) {
                navigate('/admin');
            } else {
                navigate('/');
            }
        } catch {
            setError('Email ou mot de passe incorrect');
        }
    };

    const handleRegister = async () => {
        setError('');
        if (registerData.password !== registerData.password_confirmation) {
            setError('Les mots de passe ne correspondent pas');
            return;
        }
        try {
            await api.post('/register', {
                name: registerData.first_name + ' ' + registerData.last_name,
                email: registerData.email,
                password: registerData.password,
                password_confirmation: registerData.password_confirmation,
                phone: registerData.phone,
                address: registerData.address1 + ' ' + registerData.address2,
            });
            setSuccess('Compte créé avec succès ! Vous pouvez maintenant vous connecter.');
            setMode('login');
        } catch {
            setError("Erreur lors de la création du compte. L'email existe peut-être déjà.");
        }
    };

    return (
        <div style={{ maxWidth: '700px', margin: '40px auto', padding: '0 16px' }}>

            {mode === 'login' && (
                <div style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden' }}>
                    <div style={{ background: '#3b3228', color: 'white', padding: '16px 24px', fontSize: '18px', fontWeight: '500' }}>
                        Connexion
                    </div>
                    <div style={{ padding: '24px' }}>
                        {error && <p style={{ color: 'red', marginBottom: '16px' }}>{error}</p>}
                        {success && <p style={{ color: 'green', marginBottom: '16px' }}>{success}</p>}

                        <div style={{ marginBottom: '16px' }}>
                            <label style={labelStyle}>Email</label>
                            <input
                                type="email"
                                style={inputStyle}
                                value={loginData.email}
                                onChange={e => setLoginData({ ...loginData, email: e.target.value })}
                            />
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <label style={labelStyle}>Mot de passe</label>
                            <input
                                type="password"
                                style={inputStyle}
                                value={loginData.password}
                                onChange={e => setLoginData({ ...loginData, password: e.target.value })}
                            />
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <button
                                onClick={handleLogin}
                                style={{ padding: '10px 28px', background: '#3b3228', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '500' }}
                            >
                                Connexion
                            </button>
                            <span
                                onClick={() => { setMode('register'); setError(''); setSuccess(''); }}
                                style={{ color: '#3b3228', cursor: 'pointer', textDecoration: 'underline', fontSize: '14px' }}
                            >
                                Créer un compte maintenant
                            </span>
                        </div>
                    </div>
                </div>
            )}

            {mode === 'register' && (
                <div style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden' }}>
                    <div style={{ background: '#3b3228', color: 'white', padding: '16px 24px', fontSize: '18px', fontWeight: '500', textAlign: 'center' }}>
                        Formulaire d'inscription
                    </div>
                    <div style={{ padding: '24px' }}>
                        {error && <p style={{ color: 'red', marginBottom: '16px' }}>{error}</p>}

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                            <div>
                                <label style={labelStyle}>Prénom</label>
                                <input type="text" style={inputStyle} value={registerData.first_name}
                                    onChange={e => setRegisterData({ ...registerData, first_name: e.target.value })} />
                            </div>
                            <div>
                                <label style={labelStyle}>Nom</label>
                                <input type="text" style={inputStyle} value={registerData.last_name}
                                    onChange={e => setRegisterData({ ...registerData, last_name: e.target.value })} />
                            </div>
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={labelStyle}>Email</label>
                            <input type="email" style={inputStyle} value={registerData.email}
                                onChange={e => setRegisterData({ ...registerData, email: e.target.value })} />
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={labelStyle}>Mot de passe</label>
                            <input type="password" style={inputStyle} value={registerData.password}
                                onChange={e => setRegisterData({ ...registerData, password: e.target.value })} />
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={labelStyle}>Confirmer le mot de passe</label>
                            <input type="password" style={inputStyle} value={registerData.password_confirmation}
                                onChange={e => setRegisterData({ ...registerData, password_confirmation: e.target.value })} />
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={labelStyle}>Numéro de téléphone</label>
                            <input type="tel" style={inputStyle} value={registerData.phone}
                                onChange={e => setRegisterData({ ...registerData, phone: e.target.value })} />
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={labelStyle}>Adresse 1</label>
                            <input type="text" style={inputStyle} value={registerData.address1}
                                onChange={e => setRegisterData({ ...registerData, address1: e.target.value })} />
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <label style={labelStyle}>Adresse 2</label>
                            <input type="text" style={inputStyle} value={registerData.address2}
                                onChange={e => setRegisterData({ ...registerData, address2: e.target.value })} />
                        </div>

                        <button
                            onClick={handleRegister}
                            style={{ width: '100%', padding: '14px', background: '#3b3228', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', fontSize: '16px', marginBottom: '12px' }}
                        >
                            S'inscrire
                        </button>

                        <p style={{ textAlign: 'center', fontSize: '14px', color: '#555' }}>
                            Déjà un compte ?{' '}
                            <span
                                onClick={() => { setMode('login'); setError(''); }}
                                style={{ color: '#3b3228', cursor: 'pointer', textDecoration: 'underline' }}
                            >
                                Se connecter
                            </span>
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Login;