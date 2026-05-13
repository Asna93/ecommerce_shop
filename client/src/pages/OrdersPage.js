import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { useState } from 'react';

const OrdersPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    useEffect(() => {
        if (!token) {
            navigate('/login');
            return;
        }
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const { data } = await API.get('/orders/');
            setOrders(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching orders:', error);
            setLoading(false);
        }
    };

    if (loading) return (
        <div style={styles.center}>
            <h2>Loading orders...</h2>
        </div>
    );

    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <div style={styles.breadcrumb}>
                    <Link to="/" style={styles.breadLink}>Home</Link>
                    <span> › </span>
                    <span>My Orders</span>
                </div>
                <h1 style={styles.title}>MY ORDERS</h1>
            </div>

            {/* Orders List */}
            {orders.length === 0 ? (
                <div style={styles.emptyOrders}>
                    <h3 style={styles.emptyTitle}>No orders yet!</h3>
                    <p style={styles.emptyText}>
                        You haven't placed any orders yet.
                    </p>
                    <Link to="/products" style={styles.shopBtn}>
                        Start Shopping
                    </Link>
                </div>
            ) : (
                <div style={styles.ordersList}>
                    {orders.map((order) => (
                        <div key={order.id} style={styles.orderCard}>
                            {/* Order Header */}
                            <div style={styles.orderHeader}>
                                <div>
                                    <h3 style={styles.orderId}>
                                        Order #{order.id}
                                    </h3>
                                    <p style={styles.orderDate}>
                                        {new Date(order.created_at).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })}
                                    </p>
                                </div>
                                <div style={styles.orderRight}>
                                    <span style={{
                                        ...styles.statusBadge,
                                        backgroundColor:
                                            order.status === 'delivered' ? '#E7F7E7' :
                                            order.status === 'processing' ? '#FFF7E7' :
                                            order.status === 'cancelled' ? '#FFE7E7' :
                                            '#E7F0FF',
                                        color:
                                            order.status === 'delivered' ? '#01AB31' :
                                            order.status === 'processing' ? '#FF8C00' :
                                            order.status === 'cancelled' ? '#FF0000' :
                                            '#0066FF',
                                    }}>
                                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                    </span>
                                    <p style={styles.orderTotal}>
                                        ${order.total_price}
                                    </p>
                                </div>
                            </div>

                            {/* Order Items */}
                            <div style={styles.orderItems}>
                                {order.items?.map((item) => (
                                    <div key={item.id} style={styles.orderItem}>
                                        <img
                                            src={item.product.image}
                                            alt={item.product.name}
                                            style={styles.itemImage}
                                        />
                                        <div style={styles.itemInfo}>
                                            <h4 style={styles.itemName}>
                                                {item.product.name}
                                            </h4>
                                            <p style={styles.itemQty}>
                                                Quantity: {item.quantity}
                                            </p>
                                            <p style={styles.itemPrice}>
                                                ${item.price}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Newsletter */}
            <div style={styles.newsletter}>
                <h2 style={styles.newsletterTitle}>
                    STAY UPTO DATE ABOUT<br />OUR LATEST OFFERS
                </h2>
                <div style={styles.newsletterForm}>
                    <input
                        type="email"
                        placeholder="✉️ Enter your email address"
                        style={styles.newsletterInput}
                    />
                    <button style={styles.newsletterBtn}>
                        Subscribe to Newsletter
                    </button>
                </div>
            </div>

            {/* Footer */}
            <footer style={styles.footer}>
                <div style={styles.footerTop}>
                    <div style={styles.footerBrand}>
                        <h3 style={styles.footerLogo}>SHOP.CO</h3>
                        <p style={styles.footerTagline}>
                            We have clothes that suits your style and
                            which you're proud to wear. From women to men.
                        </p>
                        <div style={styles.socialIcons}>
                            <span style={styles.socialIcon}>🐦</span>
                            <span style={styles.socialIcon}>📘</span>
                            <span style={styles.socialIcon}>📸</span>
                            <span style={styles.socialIcon}>▶️</span>
                        </div>
                    </div>
                    <div style={styles.footerLinks}>
                        {[
                            { title: 'COMPANY', links: ['About', 'Features', 'Works', 'Career'] },
                            { title: 'HELP', links: ['Customer Support', 'Delivery Details', 'Terms & Conditions', 'Privacy Policy'] },
                            { title: 'FAQ', links: ['Account', 'Manage Deliveries', 'Orders', 'Payments'] },
                            { title: 'RESOURCES', links: ['Free eBooks', 'Development Tutorial', 'How to - Blog', 'Youtube Playlist'] },
                        ].map((col) => (
                            <div key={col.title} style={styles.footerColumn}>
                                <h4 style={styles.footerColumnTitle}>{col.title}</h4>
                                {col.links.map((link) => (
                                    <span key={link} style={styles.footerLink}>{link}</span>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
                <div style={styles.footerBottom}>
                    <p style={styles.footerCopy}>
                        Shop.co © 2000-2023, All Rights Reserved
                    </p>
                    <div style={styles.paymentIcons}>
                        {['VISA', 'MC', 'PayPal', 'ApplePay', 'GPay'].map((p) => (
                            <span key={p} style={styles.paymentIcon}>{p}</span>
                        ))}
                    </div>
                </div>
            </footer>
        </div>
    );
};

const styles = {
    container: {
        fontFamily: 'Inter, sans-serif',
        backgroundColor: '#FFFFFF',
        minHeight: '100vh',
    },
    center: {
        textAlign: 'center',
        marginTop: '4rem',
    },
    header: {
        padding: '24px 100px',
        borderBottom: '1px solid #F0F0F0',
    },
    breadcrumb: {
        fontSize: '14px',
        color: '#666',
        marginBottom: '8px',
    },
    breadLink: {
        color: '#666',
        textDecoration: 'none',
    },
    title: {
        fontSize: '32px',
        fontWeight: '900',
        color: '#000000',
        margin: 0,
    },
    emptyOrders: {
        textAlign: 'center',
        padding: '80px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
    },
    emptyTitle: {
        fontSize: '24px',
        fontWeight: '700',
        color: '#000000',
    },
    emptyText: {
        fontSize: '14px',
        color: '#666',
    },
    shopBtn: {
        backgroundColor: '#000000',
        color: 'white',
        padding: '12px 32px',
        borderRadius: '50px',
        textDecoration: 'none',
        fontSize: '14px',
        marginTop: '8px',
    },
    ordersList: {
        padding: '32px 100px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
    },
    orderCard: {
        border: '1px solid #F0F0F0',
        borderRadius: '16px',
        overflow: 'hidden',
    },
    orderHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 24px',
        borderBottom: '1px solid #F0F0F0',
        backgroundColor: '#FAFAFA',
    },
    orderId: {
        fontSize: '16px',
        fontWeight: '700',
        margin: '0 0 4px',
    },
    orderDate: {
        fontSize: '13px',
        color: '#666',
        margin: 0,
    },
    orderRight: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '8px',
    },
    statusBadge: {
        padding: '4px 12px',
        borderRadius: '50px',
        fontSize: '12px',
        fontWeight: '600',
    },
    orderTotal: {
        fontSize: '18px',
        fontWeight: '700',
        color: '#000000',
        margin: 0,
    },
    orderItems: {
        padding: '16px 24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
    },
    orderItem: {
        display: 'flex',
        gap: '16px',
        alignItems: 'center',
        paddingBottom: '16px',
        borderBottom: '1px solid #F0F0F0',
    },
    itemImage: {
        width: '80px',
        height: '80px',
        objectFit: 'cover',
        borderRadius: '8px',
        backgroundColor: '#F0F0F0',
    },
    itemInfo: {
        flex: 1,
    },
    itemName: {
        fontSize: '14px',
        fontWeight: '700',
        margin: '0 0 4px',
    },
    itemQty: {
        fontSize: '13px',
        color: '#666',
        margin: '0 0 4px',
    },
    itemPrice: {
        fontSize: '14px',
        fontWeight: '600',
        margin: 0,
    },
    newsletter: {
        backgroundColor: '#000000',
        borderRadius: '20px',
        margin: '0 40px 40px',
        padding: '40px 60px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '40px',
    },
    newsletterTitle: {
        fontSize: '28px',
        fontWeight: '900',
        color: '#FFFFFF',
        margin: 0,
        lineHeight: '1.3',
    },
    newsletterForm: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        minWidth: '300px',
    },
    newsletterInput: {
        padding: '14px 20px',
        borderRadius: '50px',
        border: 'none',
        fontSize: '14px',
        backgroundColor: '#1a1a1a',
        color: 'white',
        outline: 'none',
    },
    newsletterBtn: {
        padding: '14px 20px',
        borderRadius: '50px',
        border: 'none',
        backgroundColor: '#FFFFFF',
        color: '#000000',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
    },
    footer: {
        backgroundColor: '#F0F0F0',
        padding: '40px 100px 20px',
    },
    footerTop: {
        display: 'flex',
        gap: '60px',
        marginBottom: '32px',
    },
    footerBrand: {
        maxWidth: '220px',
    },
    footerLogo: {
        fontSize: '24px',
        fontWeight: '900',
        color: '#000000',
        margin: '0 0 12px',
    },
    footerTagline: {
        fontSize: '13px',
        color: '#666',
        lineHeight: '1.6',
        marginBottom: '16px',
    },
    socialIcons: {
        display: 'flex',
        gap: '8px',
    },
    socialIcon: {
        fontSize: '18px',
        cursor: 'pointer',
    },
    footerLinks: {
        flex: 1,
        display: 'flex',
        justifyContent: 'space-between',
    },
    footerColumn: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    footerColumnTitle: {
        fontSize: '14px',
        fontWeight: '700',
        color: '#000000',
        margin: 0,
        letterSpacing: '1px',
    },
    footerLink: {
        fontSize: '13px',
        color: '#666',
        cursor: 'pointer',
    },
    footerBottom: {
        borderTop: '1px solid #E0E0E0',
        paddingTop: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    footerCopy: {
        fontSize: '13px',
        color: '#666',
        margin: 0,
    },
    paymentIcons: {
        display: 'flex',
        gap: '8px',
    },
    paymentIcon: {
        backgroundColor: '#FFFFFF',
        padding: '4px 8px',
        borderRadius: '4px',
        fontSize: '11px',
        fontWeight: '700',
        color: '#000000',
        border: '1px solid #E0E0E0',
    },
};

export default OrdersPage;