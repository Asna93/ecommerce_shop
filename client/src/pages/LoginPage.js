import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../redux/actions/authActions';
import { useNavigate, Link } from 'react-router-dom';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();

   const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await dispatch(login(email, password));
    if (success) {
        // Go back to previous page or home
        navigate(-1);
    }
};
    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Welcome Back</h2>
                <p style={styles.subtitle}>Login to your account</p>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={styles.input}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={styles.input}
                />
                <button onClick={handleSubmit} style={styles.button}>
                    Login
                </button>
                <p style={styles.text}>
                    Don't have an account?{' '}
                    <Link to="/register" style={styles.link}>Register</Link>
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
    input: {
        width: '100%',
        padding: '0.8rem',
        borderRadius: '5px',
        border: '1px solid #ddd',
        fontSize: '1rem',
        boxSizing: 'border-box',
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

export default LoginPage;