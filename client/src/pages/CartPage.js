import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCart, removeFromCart } from '../redux/actions/cartActions';
import { Link, useNavigate } from 'react-router-dom';

const CartPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { cart, loading } = useSelector((state) => state.cart);
    const token = localStorage.getItem('token');

    useEffect(() => {
        if (token) {
            dispatch(fetchCart());
        }
    }, [dispatch]);

    // ✅ All hooks above — returns below
    if (!token) return (
        <div style={styles.center}>
            <h2>Please login to view your cart</h2>
            <Link to="/login" style={styles.button}>Login</Link>
        </div>
    );

    if (loading) return <h2 style={styles.center}>Loading...</h2>;

    const items = cart?.items || [];
    const subtotal = items.reduce(
        (sum, item) => sum + item.product.price * item.quantity, 0
    );
    const discount = subtotal * 0.2;
    const deliveryFee = 15;
    const total = subtotal - discount + deliveryFee;

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>YOUR CART</h1>
            <div style={styles.content} className="cart-content">

                {/* Cart Items */}
                <div style={styles.cartItems} className="cart-items">
                    {items.length === 0 ? (
                        <div style={styles.emptyCart}>
                            <h3>Your cart is empty!</h3>
                            <Link to="/products" style={styles.button}>
                                Shop Now
                            </Link>
                        </div>
                    ) : (
                        items.map((item) => (
                            <div key={item.id} style={styles.cartItem}>
                                <img
                                    src={item.product.image}
                                    alt={item.product.name}
                                    style={styles.itemImage}
                                />
                                <div style={styles.itemInfo}>
                                    <div style={styles.itemHeader}>
                                        <h3 style={styles.itemName}>
                                            {item.product.name}
                                        </h3>
                                        <button
                                            onClick={() => dispatch(removeFromCart(item.product.id))}
                                            style={styles.deleteBtn}
                                        >🗑️</button>
                                    </div>
                                    <p style={styles.itemDetail}>Size: Large</p>
                                    <p style={styles.itemDetail}>Color: Black</p>
                                    <div style={styles.itemFooter}>
                                        <p style={styles.itemPrice}>
                                            ${item.product.price}
                                        </p>
                                        <div style={styles.quantityControl}>
                                            <button style={styles.qtyBtn}>−</button>
                                            <span style={styles.qty}>{item.quantity}</span>
                                            <button style={styles.qtyBtn}>+</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Order Summary */}
                <div style={styles.orderSummary} className="order-summary">
                    <h2 style={styles.summaryTitle}>Order Summary</h2>
                    <div style={styles.summaryRow}>
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div style={styles.summaryRow}>
                        <span>Discount (-20%)</span>
                        <span style={styles.discount}>-${discount.toFixed(2)}</span>
                    </div>
                    <div style={styles.summaryRow}>
                        <span>Delivery Fee</span>
                        <span>${deliveryFee}</span>
                    </div>
                    <div style={styles.divider}/>
                    <div style={styles.summaryRow}>
                        <span style={styles.totalText}>Total</span>
                        <span style={styles.totalText}>${total.toFixed(2)}</span>
                    </div>
                    <div style={styles.promoRow}>
                        <input
                            type="text"
                            placeholder="🏷️ Add promo code"
                            style={styles.promoInput}
                        />
                        <button style={styles.applyBtn}>Apply</button>
                    </div>
                    <button
                        onClick={() => navigate('/checkout')}
                        style={styles.checkoutBtn}
                    >
                        Go to Checkout →
                    </button>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        padding: '2rem 40px',
        backgroundColor: '#FFFFFF',
        minHeight: '90vh',
    },
    title: {
        fontSize: '2rem',
        fontWeight: '900',
        color: '#000000',
        marginBottom: '2rem',
    },
    content: {
        display: 'flex',
        gap: '2rem',
        alignItems: 'flex-start',
    },
    cartItems: {
        flex: 2,
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        border: '1px solid #F0F0F0',
        borderRadius: '10px',
        padding: '1.5rem',
    },
    cartItem: {
        display: 'flex',
        gap: '1rem',
        borderBottom: '1px solid #F0F0F0',
        paddingBottom: '1rem',
    },
    itemImage: {
        width: '120px',
        height: '120px',
        objectFit: 'cover',
        borderRadius: '8px',
        backgroundColor: '#F0F0F0',
    },
    itemInfo: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
    },
    itemHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    itemName: {
        fontSize: '1rem',
        fontWeight: 'bold',
        color: '#000000',
    },
    deleteBtn: {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        fontSize: '18px',
        color: '#FF0000',
    },
    itemDetail: {
        color: '#666',
        fontSize: '14px',
        margin: 0,
    },
    itemFooter: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '8px',
    },
    itemPrice: {
        fontSize: '1.1rem',
        fontWeight: 'bold',
        color: '#000000',
        margin: 0,
    },
    quantityControl: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        backgroundColor: '#F0F0F0',
        borderRadius: '50px',
        padding: '6px 16px',
    },
    qtyBtn: {
        background: 'none',
        border: 'none',
        fontSize: '18px',
        cursor: 'pointer',
        fontWeight: 'bold',
    },
    qty: {
        fontSize: '14px',
        fontWeight: 'bold',
    },
    orderSummary: {
        flex: 1,
        border: '1px solid #F0F0F0',
        borderRadius: '10px',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
    },
    summaryTitle: {
        fontSize: '1.3rem',
        fontWeight: 'bold',
        color: '#000000',
    },
    summaryRow: {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '14px',
        color: '#666',
    },
    discount: {
        color: '#FF0000',
    },
    divider: {
        borderTop: '1px solid #F0F0F0',
    },
    totalText: {
        fontSize: '1rem',
        fontWeight: 'bold',
        color: '#000000',
    },
    promoRow: {
        display: 'flex',
        gap: '8px',
    },
    promoInput: {
        flex: 1,
        padding: '10px 16px',
        borderRadius: '50px',
        border: '1px solid #F0F0F0',
        fontSize: '14px',
        backgroundColor: '#F0F0F0',
    },
    applyBtn: {
        padding: '10px 20px',
        backgroundColor: '#000000',
        color: 'white',
        border: 'none',
        borderRadius: '50px',
        cursor: 'pointer',
        fontSize: '14px',
    },
    checkoutBtn: {
        width: '100%',
        padding: '14px',
        backgroundColor: '#000000',
        color: 'white',
        border: 'none',
        borderRadius: '50px',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: 'bold',
    },
    center: {
        textAlign: 'center',
        marginTop: '4rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
    },
    emptyCart: {
        textAlign: 'center',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
    },
    button: {
        backgroundColor: '#000000',
        color: 'white',
        padding: '12px 24px',
        borderRadius: '50px',
        textDecoration: 'none',
        fontSize: '14px',
    },
};

export default CartPage;