import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductDetail, fetchProducts } from '../redux/actions/productActions';
import { addToCart } from '../redux/actions/cartActions';
import { useParams, useNavigate, Link } from 'react-router-dom';

const StarRating = ({ rating }) => (
    <span style={{ color: '#FFC107', fontSize: '14px' }}>
        {'★'.repeat(Math.floor(rating))}
        {'☆'.repeat(5 - Math.floor(rating))}
        <span style={{ color: '#666', marginLeft: '4px', fontSize: '13px' }}>
            {rating}/5
        </span>
    </span>
);

const reviews = [
    { name: "Samantha D.", rating: 4.5, date: "August 14, 2023", text: "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to shirt!" },
    { name: "Alex M.", rating: 4, date: "August 15, 2023", text: "The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I'm quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me." },
    { name: "Ethan R.", rating: 3.5, date: "August 16, 2023", text: "This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can see the designer's touch in every aspect of this shirt." },
    { name: "Olivia P.", rating: 4, date: "August 17, 2023", text: "As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear. It's evident that the designer poured their creativity into making this t-shirt stand out." },
    { name: "Liam K.", rating: 4, date: "August 18, 2023", text: "This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer's skill. It's like wearing a piece of art that reflects my passion for both design and fashion." },
    { name: "Ava H.", rating: 4.5, date: "August 19, 2023", text: "I'm not just wearing a t-shirt; I'm wearing a piece of design philosophy. The intricate details and thoughtful layout of the design make this shirt a conversation starter." },
];

const ProductDetailPage = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { product, products, loading } = useSelector((state) => state.products);

    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedColor, setSelectedColor] = useState(0);
    const [selectedSize, setSelectedSize] = useState('Large');
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('reviews');

    const colors = ['#4B5320', '#2C4A2E', '#1B2A4A'];
    const sizes = ['Small', 'Medium', 'Large', 'X-Large'];

    useEffect(() => {
        dispatch(fetchProductDetail(id));
        dispatch(fetchProducts());
        window.scrollTo(0, 0);
    }, [dispatch, id]);

    const handleAddToCart = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }
        const success = await dispatch(addToCart(product.id, quantity));
        if (success) {
            navigate('/cart');
        }
    };

    const discount = product?.original_price
        ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
        : null;

    const relatedProducts = products
        .filter((p) => p.id !== product?.id)
        .slice(0, 4);

    // Loading state
    if (loading) return (
        <div style={styles.centerPage}>
            <div style={styles.loadingSpinner}>⏳</div>
            <h2>Loading product...</h2>
        </div>
    );

    // Not found state
    if (!product) return (
        <div style={styles.centerPage}>
            <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>
                Product not found!
            </h2>
            <p style={{ color: '#666', marginBottom: '24px' }}>
                The product you're looking for doesn't exist.
            </p>
            <Link to="/products" style={styles.backBtn}>
                Back to Products
            </Link>
        </div>
    );

    const images = [product.image, product.image, product.image];

    return (
        <div style={styles.container}>

            {/* Breadcrumb */}
            <div style={styles.breadcrumb}>
                <Link to="/" style={styles.breadLink}>Home</Link>
                <span style={styles.breadSep}> › </span>
                <Link to="/products" style={styles.breadLink}>Shop</Link>
                <span style={styles.breadSep}> › </span>
                <Link to="/products" style={styles.breadLink}>{product.category}</Link>
                <span style={styles.breadSep}> › </span>
                <span style={styles.breadCurrent}>{product.name}</span>
            </div>

            {/* Product Section */}
            <div style={styles.productSection} className="product-section">
                {/* Images */}
                <div style={styles.imagesSection} className="images-section">
                    {/* Thumbnails */}
                    <div style={styles.thumbnails} className="thumbnails">
                        {images.map((img, index) => (
                            <div
                                key={index}
                                onClick={() => setSelectedImage(index)}
                                style={{
                                    ...styles.thumbnail,
                                    border: selectedImage === index
                                        ? '2px solid #000000'
                                        : '2px solid transparent',
                                }}
                            >
                                <img
                                    src={img}
                                    alt={product.name}
                                    style={styles.thumbnailImg}
                                />
                            </div>
                        ))}
                    </div>
                    {/* Main Image */}
                    <div style={styles.mainImageContainer}>
                        <img
                            src={images[selectedImage]}
                            alt={product.name}
                            style={styles.mainImage}
                        />
                    </div>
                </div>

                {/* Product Info */}
                <div style={styles.productInfo}>
                    <h1 style={styles.productName}>{product.name}</h1>
                    <div style={styles.ratingRow}>
                        <StarRating rating={product.rating} />
                        <span style={styles.ratingCount}>(451)</span>
                    </div>

                    {/* Price */}
                    <div style={styles.priceRow}>
                        <span style={styles.price}>${product.price}</span>
                        {product.original_price && (
                            <>
                                <span style={styles.originalPrice}>
                                    ${product.original_price}
                                </span>
                                <span style={styles.discountBadge}>
                                    -{discount}%
                                </span>
                            </>
                        )}
                    </div>

                    <p style={styles.description}>{product.description}</p>
                    <div style={styles.divider}/>

                    {/* Colors */}
                    <div style={styles.section}>
                        <p style={styles.sectionLabel}>Select Colors</p>
                        <div style={styles.colorsRow}>
                            {colors.map((color, index) => (
                                <div
                                    key={index}
                                    onClick={() => setSelectedColor(index)}
                                    style={{
                                        ...styles.colorCircle,
                                        backgroundColor: color,
                                        border: selectedColor === index
                                            ? '3px solid #000'
                                            : '3px solid transparent',
                                        outline: selectedColor === index
                                            ? '2px solid #fff'
                                            : 'none',
                                        outlineOffset: '-5px',
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                    <div style={styles.divider}/>

                    {/* Sizes */}
                    <div style={styles.section}>
                        <p style={styles.sectionLabel}>Choose Size</p>
                        <div style={styles.sizesRow}>
                            {sizes.map((size) => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    style={{
                                        ...styles.sizeBtn,
                                        backgroundColor: selectedSize === size
                                            ? '#000000' : '#F0F0F0',
                                        color: selectedSize === size
                                            ? '#FFFFFF' : '#000000',
                                    }}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div style={styles.divider}/>

                    {/* Quantity + Add to Cart */}
                    <div style={styles.cartRow}>
                        <div style={styles.quantityControl}>
                            <button
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                style={styles.qtyBtn}
                            >−</button>
                            <span style={styles.qty}>{quantity}</span>
                            <button
                                onClick={() => setQuantity(quantity + 1)}
                                style={styles.qtyBtn}
                            >+</button>
                        </div>
                        <button
                            onClick={handleAddToCart}
                            style={styles.addToCartBtn}
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div style={styles.tabs}>
                {['details', 'reviews', 'faqs'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        style={{
                            ...styles.tab,
                            borderBottom: activeTab === tab
                                ? '2px solid #000000'
                                : '2px solid transparent',
                            fontWeight: activeTab === tab ? '700' : '400',
                            color: activeTab === tab ? '#000' : '#666',
                        }}
                    >
                        {tab === 'details' ? 'Product Details' :
                         tab === 'reviews' ? 'Rating & Reviews' : 'FAQs'}
                    </button>
                ))}
            </div>

            {/* Reviews Section */}
            {activeTab === 'reviews' && (
                <div style={styles.reviewsSection}>
                    <div style={styles.reviewsHeader}>
                        <h3 style={styles.reviewsTitle}>
                            All Reviews{' '}
                            <span style={styles.reviewCount}>(451)</span>
                        </h3>
                        <div style={styles.reviewsActions}>
                            <button style={styles.filterBtn}>⚙️ Latest</button>
                            <button style={styles.writeReviewBtn}>
                                Write a Review
                            </button>
                        </div>
                    </div>
                    <div style={styles.reviewsGrid} className="reviews-grid-2">
                        {reviews.map((review, index) => (
                            <div key={index} style={styles.reviewCard}>
                                <div style={styles.reviewHeader}>
                                    <StarRating rating={review.rating} />
                                    <span style={styles.reviewMenu}>•••</span>
                                </div>
                                <div style={styles.reviewerRow}>
                                    <h4 style={styles.reviewerName}>
                                        {review.name}
                                    </h4>
                                    <span style={styles.verifiedBadge}>✓</span>
                                </div>
                                <p style={styles.reviewText}>{review.text}</p>
                                <p style={styles.reviewDate}>
                                    Posted on {review.date}
                                </p>
                            </div>
                        ))}
                    </div>
                    <div style={styles.loadMoreContainer}>
                        <button style={styles.loadMoreBtn}>
                            Load More Reviews
                        </button>
                    </div>
                </div>
            )}

            {activeTab === 'details' && (
                <div style={styles.reviewsSection}>
                    <p style={{ color: '#666', lineHeight: '1.8' }}>
                        {product.description}
                    </p>
                </div>
            )}

            {activeTab === 'faqs' && (
                <div style={styles.reviewsSection}>
                    <p style={{ color: '#666' }}>
                        Frequently asked questions will appear here.
                    </p>
                </div>
            )}

            {/* You Might Also Like */}
            {relatedProducts.length > 0 && (
                <div style={styles.relatedSection}>
                    <h2 style={styles.relatedTitle}>YOU MIGHT ALSO LIKE</h2>
                    <div style={styles.relatedGrid} className="related-grid">
                        {relatedProducts.map((p) => {
                            const disc = p.original_price
                                ? Math.round(((p.original_price - p.price) / p.original_price) * 100)
                                : null;
                            return (
                                <Link
                                    to={`/products/${p.id}`}
                                    key={p.id}
                                    style={styles.relatedCard}
                                >
                                    <div style={styles.relatedImageContainer}>
                                        <img
                                            src={p.image}
                                            alt={p.name}
                                            style={styles.relatedImage}
                                        />
                                    </div>
                                    <h3 style={styles.relatedName}>{p.name}</h3>
                                    <StarRating rating={p.rating} />
                                    <div style={styles.priceRow}>
                                        <span style={styles.price}>
                                            ${p.price}
                                        </span>
                                        {p.original_price && (
                                            <>
                                                <span style={styles.originalPrice}>
                                                    ${p.original_price}
                                                </span>
                                                <span style={styles.discountBadge}>
                                                    -{disc}%
                                                </span>
                                            </>
                                        )}
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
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
                                <h4 style={styles.footerColumnTitle}>
                                    {col.title}
                                </h4>
                                {col.links.map((link) => (
                                    <span key={link} style={styles.footerLink}>
                                        {link}
                                    </span>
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
    },
    centerPage: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        gap: '16px',
        textAlign: 'center',
        padding: '40px',
    },
    loadingSpinner: {
        fontSize: '40px',
    },
    backBtn: {
        backgroundColor: '#000000',
        color: 'white',
        padding: '12px 32px',
        borderRadius: '50px',
        textDecoration: 'none',
        fontSize: '14px',
    },
    breadcrumb: {
        padding: '16px 100px',
        fontSize: '14px',
        color: '#666',
    },
    breadLink: {
        color: '#666',
        textDecoration: 'none',
    },
    breadSep: {
        margin: '0 4px',
        color: '#999',
    },
    breadCurrent: {
        color: '#000',
        fontWeight: '500',
    },
    productSection: {
        display: 'flex',
        gap: '40px',
        padding: '0 100px 40px',
    },
    imagesSection: {
        display: 'flex',
        gap: '16px',
        flex: 1,
    },
    thumbnails: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    thumbnail: {
        width: '80px',
        height: '80px',
        borderRadius: '8px',
        overflow: 'hidden',
        cursor: 'pointer',
        backgroundColor: '#F0F0F0',
    },
    thumbnailImg: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },
    mainImageContainer: {
        flex: 1,
        backgroundColor: '#F0F0F0',
        borderRadius: '16px',
        overflow: 'hidden',
        maxHeight: '480px',
    },
    mainImage: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },
    productInfo: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    productName: {
        fontSize: '28px',
        fontWeight: '900',
        color: '#000000',
        margin: 0,
        textTransform: 'uppercase',
    },
    ratingRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    ratingCount: {
        fontSize: '13px',
        color: '#666',
    },
    priceRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    price: {
        fontSize: '28px',
        fontWeight: '700',
        color: '#000000',
    },
    originalPrice: {
        fontSize: '20px',
        color: '#999',
        textDecoration: 'line-through',
    },
    discountBadge: {
        backgroundColor: '#FFE7E7',
        color: '#FF3333',
        padding: '4px 12px',
        borderRadius: '50px',
        fontSize: '13px',
        fontWeight: '500',
    },
    description: {
        fontSize: '14px',
        color: '#666',
        lineHeight: '1.7',
        margin: 0,
    },
    divider: {
        borderTop: '1px solid #F0F0F0',
    },
    section: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    sectionLabel: {
        fontSize: '14px',
        color: '#666',
        margin: 0,
    },
    colorsRow: {
        display: 'flex',
        gap: '12px',
    },
    colorCircle: {
        width: '36px',
        height: '36px',
        borderRadius: '50%',
        cursor: 'pointer',
    },
    sizesRow: {
        display: 'flex',
        gap: '8px',
        flexWrap: 'wrap',
    },
    sizeBtn: {
        padding: '8px 20px',
        borderRadius: '50px',
        border: 'none',
        fontSize: '14px',
        cursor: 'pointer',
    },
    cartRow: {
        display: 'flex',
        gap: '16px',
        alignItems: 'center',
    },
    quantityControl: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        backgroundColor: '#F0F0F0',
        borderRadius: '50px',
        padding: '10px 20px',
    },
    qtyBtn: {
        background: 'none',
        border: 'none',
        fontSize: '20px',
        cursor: 'pointer',
        fontWeight: 'bold',
        lineHeight: 1,
    },
    qty: {
        fontSize: '16px',
        fontWeight: '600',
        minWidth: '20px',
        textAlign: 'center',
    },
    addToCartBtn: {
        flex: 1,
        padding: '14px',
        backgroundColor: '#000000',
        color: 'white',
        border: 'none',
        borderRadius: '50px',
        fontSize: '16px',
        fontWeight: '500',
        cursor: 'pointer',
    },
    tabs: {
        display: 'flex',
        justifyContent: 'center',
        gap: '60px',
        borderBottom: '1px solid #F0F0F0',
        padding: '0 100px',
        marginBottom: '32px',
    },
    tab: {
        background: 'none',
        border: 'none',
        padding: '16px 0',
        fontSize: '16px',
        cursor: 'pointer',
    },
    reviewsSection: {
        padding: '0 100px 40px',
    },
    reviewsHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '24px',
    },
    reviewsTitle: {
        fontSize: '20px',
        fontWeight: '700',
        margin: 0,
    },
    reviewCount: {
        color: '#666',
        fontWeight: '400',
    },
    reviewsActions: {
        display: 'flex',
        gap: '12px',
    },
    filterBtn: {
        padding: '10px 20px',
        border: '1px solid #F0F0F0',
        borderRadius: '50px',
        backgroundColor: 'white',
        cursor: 'pointer',
        fontSize: '14px',
    },
    writeReviewBtn: {
        padding: '10px 20px',
        backgroundColor: '#000000',
        color: 'white',
        border: 'none',
        borderRadius: '50px',
        cursor: 'pointer',
        fontSize: '14px',
    },
    reviewsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '24px',
    },
    reviewCard: {
        border: '1px solid #F0F0F0',
        borderRadius: '16px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    reviewHeader: {
        display: 'flex',
        justifyContent: 'space-between',
    },
    reviewMenu: {
        color: '#666',
        cursor: 'pointer',
    },
    reviewerRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    reviewerName: {
        fontSize: '16px',
        fontWeight: '700',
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
    reviewDate: {
        fontSize: '13px',
        color: '#999',
        margin: 0,
    },
    loadMoreContainer: {
        textAlign: 'center',
        marginTop: '24px',
    },
    loadMoreBtn: {
        padding: '12px 40px',
        border: '1px solid #000000',
        borderRadius: '50px',
        backgroundColor: 'white',
        cursor: 'pointer',
        fontSize: '14px',
    },
    relatedSection: {
        padding: '40px 100px',
    },
    relatedTitle: {
        fontSize: '32px',
        fontWeight: '900',
        textAlign: 'center',
        marginBottom: '32px',
    },
    relatedGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '24px',
    },
    relatedCard: {
        textDecoration: 'none',
        color: '#000000',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    relatedImageContainer: {
        backgroundColor: '#F0F0F0',
        borderRadius: '12px',
        overflow: 'hidden',
        aspectRatio: '1',
        marginBottom: '4px',
    },
    relatedImage: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },
    relatedName: {
        fontSize: '14px',
        fontWeight: '700',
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

export default ProductDetailPage;