import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

function AdminLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async () => {
        setError('');
        try {
            const res = await api.post('/login', { email, password });
            if (!res.data.user.is_admin) {
                setError('Accès refusé — compte admin requis');
                return;
            }
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('isAdmin', 'true');
            localStorage.setItem('user', JSON.stringify(res.data.user));
            navigate('/admin');
        } catch {
            setError('Email ou mot de passe incorrect');
        }
    };

    return (
        <div style={{ minHeight: '100vh', background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ background: 'white', padding: '48px', borderRadius: '8px', width: '400px', boxShadow: '0 2px 16px rgba(0,0,0,0.1)' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '32px', color: '#2a2a2a', fontWeight: '400', fontSize: '24px' }}>
                    Admin Login
                </h2>

                {error && <p style={{ color: 'red', marginBottom: '16px', fontSize: '14px' }}>{error}</p>}

                <div style={{ marginBottom: '20px' }}>
                    <label style={{ fontSize: '14px', color: '#555', display: 'block', marginBottom: '6px' }}>Email address</label>
                    <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px', boxSizing: 'border-box', outline: 'none' }}
                    />
                </div>

                <div style={{ marginBottom: '28px' }}>
                    <label style={{ fontSize: '14px', color: '#555', display: 'block', marginBottom: '6px' }}>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleLogin()}
                        style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px', boxSizing: 'border-box', outline: 'none' }}
                    />
                </div>

                <button
                    onClick={handleLogin}
                    style={{ width: '100px', padding: '12px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '15px', fontWeight: '500' }}
                >
                    Login
                </button>

                <div style={{ marginTop: '16px', textAlign: 'right' }}>
                    <span
                        onClick={() => navigate('/admin/register')}
                        style={{ fontSize: '14px', color: '#555', cursor: 'pointer' }}
                    >
                        → Register
                    </span>
                </div>
            </div>
        </div>
    );
}

export default AdminLogin;