import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

function AdminRegister() {
    const [form, setForm] = useState({ name: '', email: '', password: '', password_confirmation: '' });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    const handleRegister = async () => {
        setError('');
        if (form.password !== form.password_confirmation) {
            setError('Passwords do not match');
            return;
        }
        try {
            await api.post('/admin/register', form);
            setSuccess('Admin account created successfully!');
            setTimeout(() => navigate('/admin/login'), 2000);
        } catch {
            setError('Error creating account. Email may already exist.');
        }
    };

    const inputStyle = {
        width: '100%', padding: '12px', border: '1px solid #ddd',
        borderRadius: '4px', fontSize: '14px', boxSizing: 'border-box', outline: 'none',
    };

    return (
        <div style={{ minHeight: '100vh', background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ background: 'white', padding: '48px', borderRadius: '8px', width: '400px', boxShadow: '0 2px 16px rgba(0,0,0,0.1)' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '32px', color: '#2a2a2a', fontWeight: '400', fontSize: '24px' }}>
                    Admin Registration
                </h2>

                {error && <p style={{ color: 'red', marginBottom: '16px', fontSize: '14px' }}>{error}</p>}
                {success && <p style={{ color: 'green', marginBottom: '16px', fontSize: '14px' }}>{success}</p>}

                <div style={{ marginBottom: '20px' }}>
                    <label style={{ fontSize: '14px', color: '#555', display: 'block', marginBottom: '6px' }}>Full Name</label>
                    <input type="text" style={inputStyle} value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <label style={{ fontSize: '14px', color: '#555', display: 'block', marginBottom: '6px' }}>Email Address</label>
                    <input type="email" style={inputStyle} value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <label style={{ fontSize: '14px', color: '#555', display: 'block', marginBottom: '6px' }}>Password</label>
                    <input type="password" style={inputStyle} value={form.password}
                        onChange={e => setForm({ ...form, password: e.target.value })} />
                </div>

                <div style={{ marginBottom: '28px' }}>
                    <label style={{ fontSize: '14px', color: '#555', display: 'block', marginBottom: '6px' }}>Confirm Password</label>
                    <input type="password" style={inputStyle} value={form.password_confirmation}
                        onChange={e => setForm({ ...form, password_confirmation: e.target.value })} />
                </div>

                <button
                    onClick={handleRegister}
                    style={{ width: '120px', padding: '12px', background: '#c9a84c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '15px', fontWeight: '500' }}
                >
                    Register
                </button>

                <div style={{ marginTop: '16px', textAlign: 'right' }}>
                    <span onClick={() => navigate('/admin/login')}
                        style={{ fontSize: '14px', color: '#555', cursor: 'pointer' }}>
                        → Login
                    </span>
                </div>
            </div>
        </div>
    );
}

export default AdminRegister;