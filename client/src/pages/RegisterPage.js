import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { register } from '../redux/actions/authActions';
import { useNavigate, Link } from 'react-router-dom';

const RegisterPage = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading } = useSelector((state) => state.auth);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validation
        if (!email || !password) {
            setError('Email and password are required!');
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match!');
            return;
        }

        if (password.length < 8) {
            setError('Password must be at least 8 characters!');
            return;
        }

        const success = await dispatch(register(username, email, password));
        if (success) {
            navigate('/login');
        } else {
            setError('Registration failed! Email may already exist.');
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Create Account</h2>
                <p style={styles.subtitle}>Join SHOP.CO today!</p>

                {error && (
                    <div style={styles.errorBox}>
                        {error}
                    </div>
                )}

                <input
                    type="text"
                    placeholder="Username (optional)"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    style={styles.input}
                />
                <input
                    type="email"
                    placeholder="Email *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={styles.input}
                />
                <input
                    type="password"
                    placeholder="Password *"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={styles.input}
                />
                <input
                    type="password"
                    placeholder="Confirm Password *"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    style={styles.input}
                />
                <button
                    onClick={handleSubmit}
                    style={{
                        ...styles.button,
                        opacity: loading ? 0.7 : 1,
                    }}
                    disabled={loading}
                >
                    {loading ? 'Creating Account...' : 'Register'}
                </button>
                <p style={styles.text}>
                    Already have an account?{' '}
                    <Link to="/login" style={styles.link}>Login</Link>
                </p>
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '90vh',
        backgroundColor: '#f5f5f5',
    },
    card: {
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        width: '400px',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
    },
    title: {
        textAlign: 'center',
        color: '#000000',
        marginBottom: '0',
    },
    subtitle: {
        textAlign: 'center',
        color: '#666',
        margin: '0',
        fontSize: '14px',
    },
    errorBox: {
        backgroundColor: '#FFE7E7',
        color: '#FF0000',
        padding: '10px 16px',
        borderRadius: '8px',
        fontSize: '14px',
        textAlign: 'center',
    },
    input: {
        width: '100%',
        padding: '0.8rem',
        borderRadius: '5px',
        border: '1px solid #ddd',
        fontSize: '1rem',
        boxSizing: 'border-box',
        outline: 'none',
    },
    button: {
        width: '100%',
        padding: '0.8rem',
        backgroundColor: '#000000',
        color: 'white',
        border: 'none',
        borderRadius: '50px',
        fontSize: '1rem',
        cursor: 'pointer',
    },
    text: {
        textAlign: 'center',
        color: '#444',
        fontSize: '14px',
    },
    link: {
        color: '#000000',
        fontWeight: 'bold',
        textDecoration: 'none',
    },
};

export default RegisterPage;