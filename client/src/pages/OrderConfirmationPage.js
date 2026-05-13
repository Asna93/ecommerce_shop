import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import API from '../services/api';

const OrderConfirmationPage = () => {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrder();
    }, [id]);

    const fetchOrder = async () => {
        try {
            const { data } = await API.get('/orders/');
            const foundOrder = data.find((o) => o.id === parseInt(id));
            setOrder(foundOrder);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching order:', error);
            setLoading(false);
        }
    };

    if (loading) return (
        <div style={styles.center}>
            <h2>Loading...</h2>
        </div>
    );

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                {/* Success Icon */}
                <div style={styles.successIcon}>✓</div>

                <h1 style={styles.title}>Order Placed Successfully!</h1>
                <p style={styles.subtitle}>
                    Thank you for your purchase! Your order has been
                    received and is being processed.
                </p>

                {order && (
                    <div style={styles.orderInfo}>
                        <div style={styles.infoRow}>
                            <span style={styles.infoLabel}>Order ID:</span>
                            <span style={styles.infoValue}>#{order.id}</span>
                        </div>
                        <div style={styles.infoRow}>
                            <span style={styles.infoLabel}>Status:</span>
                            <span style={styles.statusBadge}>
                                {order.status}
                            </span>
                        </div>
                        <div style={styles.infoRow}>
                            <span style={styles.infoLabel}>Total:</span>
                            <span style={styles.infoValue}>
                                ${order.total_price}
                            </span>
                        </div>
                        <div style={styles.infoRow}>
                            <span style={styles.infoLabel}>Date:</span>
                            <span style={styles.infoValue}>
                                {new Date(order.created_at).toLocaleDateString()}
                            </span>
                        </div>
                    </div>
                )}

                <div style={styles.buttons}>
                    <Link to="/orders" style={styles.ordersBtn}>
                        View My Orders
                    </Link>
                    <Link to="/products" style={styles.shopBtn}>
                        Continue Shopping
                    </Link>
                </div>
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
        padding: '40px 20px',
    },
    center: {
        textAlign: 'center',
        marginTop: '4rem',
    },
    card: {
        backgroundColor: 'white',
        borderRadius: '20px',
        padding: '48px 40px',
        maxWidth: '500px',
        width: '100%',
        textAlign: 'center',
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px',
    },
    successIcon: {
        width: '80px',
        height: '80px',
        backgroundColor: '#01AB31',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '40px',
        color: 'white',
        fontWeight: 'bold',
    },
    title: {
        fontSize: '24px',
        fontWeight: '900',
        color: '#000000',
        margin: 0,
    },
    subtitle: {
        fontSize: '14px',
        color: '#666',
        lineHeight: '1.6',
        margin: 0,
    },
    orderInfo: {
        width: '100%',
        border: '1px solid #F0F0F0',
        borderRadius: '12px',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    infoRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    infoLabel: {
        fontSize: '14px',
        color: '#666',
    },
    infoValue: {
        fontSize: '14px',
        fontWeight: '700',
        color: '#000000',
    },
    statusBadge: {
        backgroundColor: '#E7F7E7',
        color: '#01AB31',
        padding: '4px 12px',
        borderRadius: '50px',
        fontSize: '12px',
        fontWeight: '600',
        textTransform: 'capitalize',
    },
    buttons: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        width: '100%',
    },
    ordersBtn: {
        padding: '14px',
        backgroundColor: '#000000',
        color: 'white',
        borderRadius: '50px',
        textDecoration: 'none',
        fontSize: '14px',
        fontWeight: '600',
        textAlign: 'center',
    },
    shopBtn: {
        padding: '14px',
        backgroundColor: 'white',
        color: '#000000',
        borderRadius: '50px',
        textDecoration: 'none',
        fontSize: '14px',
        fontWeight: '600',
        border: '1px solid #000000',
        textAlign: 'center',
    },
};

export default OrderConfirmationPage;