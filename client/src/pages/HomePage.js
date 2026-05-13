import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/actions/productActions';

// Star Rating Component
const StarRating = ({ rating }) => {
    return (
        <span style={{ color: '#FFC107', fontSize: '12px' }}>
            {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
            <span style={{ color: '#666', marginLeft: '4px' }}>{rating}/5</span>
        </span>
    );
};

// Product Card Component
const ProductCard = ({ product }) => {
    const discount = product.original_price
        ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
        : null;

    return (
        <Link to={`/products/${product.id}`} style={styles.productCard}>
            <div style={styles.productImageContainer}>
                <img
                    src={product.image}
                    alt={product.name}
                    style={styles.productImage}
                />
            </div>
            <div style={styles.productInfo}>
                <h3 style={styles.productName}>{product.name}</h3>
                <StarRating rating={product.rating} />
                <div style={styles.priceRow}>
                    <span style={styles.price}>${product.price}</span>
                    {product.original_price && (
                        <>
                            <span style={styles.originalPrice}>
                                ${product.original_price}
                            </span>
                            <span style={styles.discountBadge}>-{discount}%</span>
                        </>
                    )}
                </div>
            </div>
        </Link>
    );
};

const HomePage = () => {
    const dispatch = useDispatch();
    const { products } = useSelector((state) => state.products);

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    // Get real products from database
    const newArrivals = products.filter((p) => p.is_new === true).slice(0, 4);
    const topSelling = products.filter((p) => p.is_new === false).slice(0, 4);

    // Fallback if no products tagged
    const displayNewArrivals = newArrivals.length > 0
        ? newArrivals
        : products.slice(0, 4);
    const displayTopSelling = topSelling.length > 0
        ? topSelling
        : products.slice(4, 8);

    const reviews = [
        {
            name: "Sarah M.",
            rating: 5,
            text: "I'm blown away by the quality and style of the clothes I received from Shop.co. From the sleek designs to the comfortable fabrics, every piece I've bought has exceeded my expectations.",
        },
        {
            name: "Alex K.",
            rating: 5,
            text: "Finding clothes that align with my personal values has always been a challenge, but Shop.co has made it so easy. Their range of options is remarkable, catering to a variety of tastes and occasions.",
        },
        {
            name: "James L.",
            rating: 5,
            text: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.",
        },
    ];

    return (
        <div style={styles.container}>

            {/* Hero Section */}
            <div style={styles.hero} className="hero-section">
                <div style={styles.heroContent}>
                    <h1 style={styles.heroTitle}>
                        FIND CLOTHES<br />
                        THAT MATCHES<br />
                        YOUR STYLE
                    </h1>
                    <p style={styles.heroSubtitle}>
                        Browse through our diverse range of meticulously crafted garments,
                        designed to bring out your individuality and cater to your sense of style.
                    </p>
                    <Link to="/products" style={styles.shopNowBtn}>Shop Now</Link>
                    <div style={styles.statsRow}>
                        <div style={styles.stat}>
                            <span style={styles.statNumber}>200+</span>
                            <span style={styles.statLabel}>International Brands</span>
                        </div>
                        <div style={styles.statDivider}/>
                        <div style={styles.stat}>
                            <span style={styles.statNumber}>2,000+</span>
                            <span style={styles.statLabel}>High-Quality Products</span>
                        </div>
                        <div style={styles.statDivider}/>
                        <div style={styles.stat}>
                            <span style={styles.statNumber}>30,000+</span>
                            <span style={styles.statLabel}>Happy Customers</span>
                        </div>
                    </div>
                </div>
                <div style={styles.heroImage}>
                    <img
                        src="/images/products/couple.jpg"
                        alt="Fashion Models"
                        style={styles.heroImg}
                    />
                </div>
                {/* Star decorations */}
                <img
                    src="/images/products/star-big.png"
                    alt="star"
                    style={styles.bigStar}
                />
                <img
                    src="/images/products/star-small.png"
                    alt="star"
                    style={styles.smallStar}
                />
            </div>

            {/* Brands Section */}
            <div style={styles.brandsSection}>
                {[
                    { name: 'VERSACE', img: '/images/products/versace.png' },
                    { name: 'ZARA', img: '/images/products/zara.png' },
                    { name: 'GUCCI', img: '/images/products/gucci.png' },
                    { name: 'PRADA', img: '/images/products/prada.png' },
                    { name: 'Calvin Klein', img: '/images/products/calvin-klein.png' }
                ].map((brand) => (
                    <div key={brand.name} style={styles.brandItem}>
                        <img src={brand.img} alt={brand.name} style={styles.brandLogo} />
                    </div>
                ))}
            </div>

            {/* New Arrivals Section */}
            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>NEW ARRIVALS</h2>
                {products.length === 0 ? (
                    <p style={{ textAlign: 'center', color: '#666' }}>
                        Loading products...
                    </p>
                ) : (
                    <div style={styles.productsGrid} className="products-grid">
                        {displayNewArrivals.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
                <div style={styles.viewAllContainer}>
                    <Link to="/products" style={styles.viewAllBtn}>View All</Link>
                </div>
            </div>

            <div style={styles.sectionDivider}/>

            {/* Top Selling Section */}
            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>TOP SELLING</h2>
                {products.length === 0 ? (
                    <p style={{ textAlign: 'center', color: '#666' }}>
                        Loading products...
                    </p>
                ) : (
                    <div style={styles.productsGrid}>
                        {displayTopSelling.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
                <div style={styles.viewAllContainer}>
                    <Link to="/products" style={styles.viewAllBtn}>View All</Link>
                </div>
            </div>

            {/* Browse by Dress Style */}
            <div style={styles.browseSection} className="browse-section">
                <h2 style={styles.sectionTitle}>BROWSE BY DRESS STYLE</h2>
                <div style={styles.browseGrid} className="browse-grid">
                    <Link to="/products?style=Casual"
                        style={{
                            ...styles.browseCard,
                            backgroundImage: 'url(/images/products/Casual.png)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                        }}>
                        <span style={styles.browseLabel}>Casual</span>
                    </Link>
                    <Link to="/products?style=Formal"
                        style={{
                            ...styles.browseCard,
                            gridColumn: 'span 2',
                            backgroundImage: 'url(/images/products/Formal.png)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                        }}>
                        <span style={styles.browseLabel}>Formal</span>
                    </Link>
                    <Link to="/products?style=Party"
                        style={{
                            ...styles.browseCard,
                            gridColumn: 'span 2',
                            backgroundImage: 'url(/images/products/Party.png)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                        }}>
                        <span style={styles.browseLabel}>Party</span>
                    </Link>
                    <Link to="/products?style=Gym"
                        style={{
                            ...styles.browseCard,
                            backgroundImage: 'url(/images/products/Gym.png)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                        }}>
                        <span style={styles.browseLabel}>Gym</span>
                    </Link>
                </div>
            </div>

            {/* Happy Customers */}
            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>OUR HAPPY CUSTOMERS</h2>
                <div style={styles.reviewsGrid}>
                    {reviews.map((review, index) => (
                        <div key={index} style={styles.reviewCard}>
                            <StarRating rating={review.rating} />
                            <div style={styles.reviewerRow}>
                                <h4 style={styles.reviewerName}>{review.name}</h4>
                                <span style={styles.verifiedBadge}>✓</span>
                            </div>
                            <p style={styles.reviewText}>{review.text}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Newsletter Section */}
            <div style={styles.newsletter} className="newsletter">
                <h2 style={styles.newsletterTitle} className="newsletter-title">
                    STAY UPTO DATE ABOUT<br />OUR LATEST OFFERS
                </h2>
                <div style={styles.newsletterForm} className="newsletter-form">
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
            <footer style={styles.footer} className="footer">
                <div style={styles.footerTop} className="footer-top">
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
                    <div style={styles.footerLinks} className="footer-links">
                        <div style={styles.footerColumn}>
                            <h4 style={styles.footerColumnTitle}>COMPANY</h4>
                            {['About', 'Features', 'Works', 'Career'].map(item => (
                                <span key={item} style={styles.footerLink}>{item}</span>
                            ))}
                        </div>
                        <div style={styles.footerColumn}>
                            <h4 style={styles.footerColumnTitle}>HELP</h4>
                            {['Customer Support', 'Delivery Details', 'Terms & Conditions', 'Privacy Policy'].map(item => (
                                <span key={item} style={styles.footerLink}>{item}</span>
                            ))}
                        </div>
                        <div style={styles.footerColumn}>
                            <h4 style={styles.footerColumnTitle}>FAQ</h4>
                            {['Account', 'Manage Deliveries', 'Orders', 'Payments'].map(item => (
                                <span key={item} style={styles.footerLink}>{item}</span>
                            ))}
                        </div>
                        <div style={styles.footerColumn}>
                            <h4 style={styles.footerColumnTitle}>RESOURCES</h4>
                            {['Free eBooks', 'Development Tutorial', 'How to - Blog', 'Youtube Playlist'].map(item => (
                                <span key={item} style={styles.footerLink}>{item}</span>
                            ))}
                        </div>
                    </div>
                </div>
                <div style={styles.footerBottom} className="footer-bottom">
                    <p style={styles.footerCopy}>Shop.co © 2000-2023, All Rights Reserved</p>
                    <div style={styles.paymentIcons}>
                        <span style={styles.paymentIcon}>VISA</span>
                        <span style={styles.paymentIcon}>MC</span>
                        <span style={styles.paymentIcon}>PayPal</span>
                        <span style={styles.paymentIcon}>ApplePay</span>
                        <span style={styles.paymentIcon}>GPay</span>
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
    },
    hero: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        padding: '60px 100px 0px',
        backgroundColor: '#F2F0F1',
        minHeight: '560px',
        position: 'relative',
        overflow: 'hidden',
    },
    heroContent: {
        flex: 1,
        maxWidth: '500px',
        paddingBottom: '60px',
        position: 'relative',
        zIndex: 1,
    },
    heroTitle: {
        fontSize: '48px',
        fontWeight: '900',
        color: '#000000',
        lineHeight: '1.1',
        marginBottom: '16px',
    },
    heroSubtitle: {
        fontSize: '14px',
        color: '#666',
        marginBottom: '24px',
        lineHeight: '1.6',
    },
    shopNowBtn: {
        display: 'inline-block',
        backgroundColor: '#000000',
        color: 'white',
        padding: '14px 40px',
        borderRadius: '50px',
        textDecoration: 'none',
        fontSize: '14px',
        fontWeight: '500',
        marginBottom: '40px',
    },
    statsRow: {
        display: 'flex',
        gap: '32px',
        alignItems: 'center',
    },
    stat: {
        display: 'flex',
        flexDirection: 'column',
    },
    statNumber: {
        fontSize: '28px',
        fontWeight: '900',
        color: '#000000',
    },
    statLabel: {
        fontSize: '12px',
        color: '#666',
    },
    statDivider: {
        width: '1px',
        height: '40px',
        backgroundColor: '#E0E0E0',
    },
    heroImage: {
        position: 'absolute',
        right: '0',
        bottom: '0',
        height: '100%',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
    },
    heroImg: {
        height: '100%',
        maxHeight: '560px',
        objectFit: 'contain',
        objectPosition: 'bottom right',
        display: 'block',
    },
    brandsSection: {
        backgroundColor: '#000000',
        padding: '12px 60px',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '10px',
    },
    brandItem: {
        width: '110px',
        height: '40px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    brandLogo: {
        maxWidth: '85%',
        maxHeight: '85%',
        objectFit: 'contain',
        filter: 'brightness(0) invert(1)',
        opacity: 0.8,
    },
    section: {
        padding: '40px 100px',
    },
    sectionTitle: {
        fontSize: '36px',
        fontWeight: '900',
        color: '#000000',
        textAlign: 'center',
        marginBottom: '32px',
    },
    sectionDivider: {
        borderTop: '1px solid #F0F0F0',
        margin: '0 100px',
    },
    productsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '24px',
    },
    productCard: {
        textDecoration: 'none',
        color: '#000000',
    },
    productImageContainer: {
        backgroundColor: '#F0F0F0',
        borderRadius: '12px',
        overflow: 'hidden',
        marginBottom: '12px',
        aspectRatio: '1',
    },
    productImage: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },
    productInfo: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
    },
    productName: {
        fontSize: '14px',
        fontWeight: '700',
        color: '#000000',
        margin: 0,
    },
    priceRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginTop: '4px',
    },
    price: {
        fontSize: '16px',
        fontWeight: '700',
        color: '#000000',
    },
    originalPrice: {
        fontSize: '14px',
        color: '#999',
        textDecoration: 'line-through',
    },
    discountBadge: {
        backgroundColor: '#FFE7E7',
        color: '#FF3333',
        padding: '2px 8px',
        borderRadius: '50px',
        fontSize: '12px',
        fontWeight: '500',
    },
    viewAllContainer: {
        textAlign: 'center',
        marginTop: '32px',
    },
    viewAllBtn: {
        display: 'inline-block',
        border: '1px solid #000000',
        color: '#000000',
        padding: '12px 40px',
        borderRadius: '50px',
        textDecoration: 'none',
        fontSize: '14px',
    },
    browseSection: {
        padding: '40px 100px',
        backgroundColor: '#F0F0F0',
        borderRadius: '20px',
        margin: '0 40px 40px',
    },
    browseGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '16px',
    },
    browseCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        height: '200px',
        display: 'flex',
        alignItems: 'flex-start',
        padding: '16px',
        textDecoration: 'none',
        overflow: 'hidden',
        position: 'relative',
    },
    browseLabel: {
        fontSize: '20px',
        fontWeight: '700',
        color: '#000000',
    },
    reviewsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '24px',
    },
    reviewCard: {
        border: '1px solid #E0E0E0',
        borderRadius: '16px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    reviewerRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    reviewerName: {
        fontSize: '16px',
        fontWeight: '700',
        color: '#000000',
        margin: 0,
    },
    verifiedBadge: {
        backgroundColor: '#01AB31',
        color: 'white',
        borderRadius: '50%',
        width: '18px',
        height: '18px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '10px',
    },
    reviewText: {
        fontSize: '14px',
        color: '#666',
        lineHeight: '1.6',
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
        textDecoration: 'none',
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
    bigStar: {
        position: 'absolute',
        right: '80px',
        top: '40px',
        width: '55px',
        height: '55px',
        zIndex: 2,
    },
    smallStar: {
        position: 'absolute',
        right: '420px',
        top: '55%',
        width: '28px',
        height: '28px',
        zIndex: 2,
    },
};

export default HomePage;