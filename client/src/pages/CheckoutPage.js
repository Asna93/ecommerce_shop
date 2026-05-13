import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCart } from '../redux/actions/cartActions';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';

const CheckoutPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { cart } = useSelector((state) => state.cart);
    const { user } = useSelector((state) => state.auth);
    const token = localStorage.getItem('token');

    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [phone, setPhone] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!token) {
            navigate('/login');
            return;
        }
        dispatch(fetchCart());
    }, [dispatch, token]);

    const items = cart?.items || [];
    const subtotal = items.reduce((sum, item) =>
        sum + (item.product.price * item.quantity), 0
    );
    const discount = subtotal * 0.2;
    const deliveryFee = 15;
    const total = subtotal - discount + deliveryFee;

    const handlePlaceOrder = async () => {
        if (!address || !city || !phone) {
            setError('Please fill in all delivery details!');
            return;
        }

        if (items.length === 0) {
            setError('Your cart is empty!');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const { data } = await API.post('/orders/create/', {
                address,
                city,
                phone,
            });
            // Redirect to confirmation page
            navigate(`/order-confirmation/${data.id}`);
        } catch (error) {
            setError('Failed to place order. Please try again!');
            setLoading(false);
        }
    };

    if (items.length === 0 && !loading) return (
        <div style={styles.emptyContainer}>
            <h2>Your cart is empty!</h2>
            <Link to="/products" style={styles.shopBtn}>
                Shop Now
            </Link>
        </div>
    );

    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <div style={styles.breadcrumb}>
                    <Link to="/" style={styles.breadLink}>Home</Link>
                    <span> › </span>
                    <Link to="/cart" style={styles.breadLink}>Cart</Link>
                    <span> › </span>
                    <span>Checkout</span>
                </div>
                <h1 style={styles.title}>CHECKOUT</h1>
            </div>

            <div style={styles.content}>
                {/* Left — Delivery Details */}
                <div style={styles.leftSection}>
                    <h2 style={styles.sectionTitle}>Delivery Details</h2>

                    {error && (
                        <div style={styles.errorBox}>{error}</div>
                    )}

                    <div style={styles.formGroup}>
                        <label style={styles.label}>Full Name</label>
                        <input
                            type="text"
                            value={user?.username || ''}
                            disabled
                            style={{...styles.input, backgroundColor: '#F0F0F0'}}
                        />
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>Email</label>
                        <input
                            type="email"
                            value={user?.email || ''}
                            disabled
                            style={{...styles.input, backgroundColor: '#F0F0F0'}}
                        />
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>Phone Number *</label>
                        <input
                            type="text"
                            placeholder="Enter your phone number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            style={styles.input}
                        />
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>Delivery Address *</label>
                        <input
                            type="text"
                            placeholder="Enter your street address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            style={styles.input}
                        />
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>City *</label>
                        <input
                            type="text"
                            placeholder="Enter your city"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            style={styles.input}
                        />
                    </div>

                    {/* Cart Items */}
                    <h2 style={styles.sectionTitle}>Order Items</h2>
                    <div style={styles.orderItems}>
                        {items.map((item) => (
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
                                </div>
                                <p style={styles.itemPrice}>
                                    ${(item.product.price * item.quantity).toFixed(2)}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right — Order Summary */}
                <div style={styles.rightSection}>
                    <h2 style={styles.sectionTitle}>Order Summary</h2>
                    <div style={styles.summaryCard}>
                        <div style={styles.summaryRow}>
                            <span style={styles.summaryLabel}>Subtotal</span>
                            <span style={styles.summaryValue}>
                                ${subtotal.toFixed(2)}
                            </span>
                        </div>
                        <div style={styles.summaryRow}>
                            <span style={styles.summaryLabel}>
                                Discount (-20%)
                            </span>
                            <span style={styles.discountValue}>
                                -${discount.toFixed(2)}
                            </span>
                        </div>
                        <div style={styles.summaryRow}>
                            <span style={styles.summaryLabel}>
                                Delivery Fee
                            </span>
                            <span style={styles.summaryValue}>
                                ${deliveryFee}
                            </span>
                        </div>
                        <div style={styles.divider}/>
                        <div style={styles.summaryRow}>
                            <span style={styles.totalLabel}>Total</span>
                            <span style={styles.totalValue}>
                                ${total.toFixed(2)}
                            </span>
                        </div>

                        <button
                            onClick={handlePlaceOrder}
                            style={{
                                ...styles.placeOrderBtn,
                                opacity: loading ? 0.7 : 1,
                            }}
                            disabled={loading}
                        >
                            {loading ? 'Placing Order...' : 'Place Order →'}
                        </button>

                        <Link to="/cart" style={styles.backToCart}>
                            ← Back to Cart
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        fontFamily: 'Inter, sans-serif',
        backgroundColor: '#FFFFFF',
        minHeight: '100vh',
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
    content: {
        display: 'flex',
        gap: '40px',
        padding: '40px 100px',
        alignItems: 'flex-start',
    },
    leftSection: {
        flex: 2,
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
    },
    rightSection: {
        flex: 1,
        position: 'sticky',
        top: '20px',
    },
    sectionTitle: {
        fontSize: '20px',
        fontWeight: '700',
        color: '#000000',
        margin: '0 0 16px',
        paddingBottom: '12px',
        borderBottom: '1px solid #F0F0F0',
    },
    errorBox: {
        backgroundColor: '#FFE7E7',
        color: '#FF0000',
        padding: '12px 16px',
        borderRadius: '8px',
        fontSize: '14px',
    },
    formGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    label: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#000000',
    },
    input: {
        padding: '12px 16px',
        borderRadius: '8px',
        border: '1px solid #F0F0F0',
        fontSize: '14px',
        outline: 'none',
        width: '100%',
        boxSizing: 'border-box',
    },
    orderItems: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        border: '1px solid #F0F0F0',
        borderRadius: '12px',
        padding: '16px',
    },
    orderItem: {
        display: 'flex',
        gap: '16px',
        alignItems: 'center',
        paddingBottom: '16px',
        borderBottom: '1px solid #F0F0F0',
    },
    itemImage: {
        width: '70px',
        height: '70px',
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
        margin: 0,
    },
    itemPrice: {
        fontSize: '14px',
        fontWeight: '700',
        margin: 0,
    },
    summaryCard: {
        border: '1px solid #F0F0F0',
        borderRadius: '16px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
    },
    summaryRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    summaryLabel: {
        fontSize: '14px',
        color: '#666',
    },
    summaryValue: {
        fontSize: '14px',
        color: '#000000',
        fontWeight: '500',
    },
    discountValue: {
        fontSize: '14px',
        color: '#FF0000',
        fontWeight: '500',
    },
    divider: {
        borderTop: '1px solid #F0F0F0',
    },
    totalLabel: {
        fontSize: '16px',
        fontWeight: '700',
        color: '#000000',
    },
    totalValue: {
        fontSize: '20px',
        fontWeight: '900',
        color: '#000000',
    },
    placeOrderBtn: {
        width: '100%',
        padding: '16px',
        backgroundColor: '#000000',
        color: 'white',
        border: 'none',
        borderRadius: '50px',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'pointer',
    },
    backToCart: {
        textAlign: 'center',
        color: '#666',
        fontSize: '14px',
        textDecoration: 'none',
        display: 'block',
    },
    emptyContainer: {
        textAlign: 'center',
        padding: '80px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
    },
    shopBtn: {
        backgroundColor: '#000000',
        color: 'white',
        padding: '12px 32px',
        borderRadius: '50px',
        textDecoration: 'none',
        fontSize: '14px',
    },
};

export default CheckoutPage;