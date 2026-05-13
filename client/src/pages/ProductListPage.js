import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/actions/productActions';
import { Link } from 'react-router-dom';

const StarRating = ({ rating }) => (
    <span style={{ color: '#FFC107', fontSize: '12px' }}>
        {'★'.repeat(Math.floor(rating))}
        {'☆'.repeat(5 - Math.floor(rating))}
        <span style={{ color: '#666', marginLeft: '4px' }}>{rating}/5</span>
    </span>
);

const ProductListPage = () => {
    const dispatch = useDispatch();
    const { products, loading, error } = useSelector((state) => state.products);

    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedSize, setSelectedSize] = useState('');
    const [selectedStyle, setSelectedStyle] = useState('');
    const [priceRange, setPriceRange] = useState(500);
    const [sortBy, setSortBy] = useState('Most Popular');

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    // Filter products
    const filteredProducts = products
        .filter((p) => {
            if (selectedCategory && p.category !== selectedCategory) return false;
            if (selectedStyle && p.dress_style !== selectedStyle) return false;
            if (p.price > priceRange) return false;
            return true;
        })
        .sort((a, b) => {
            if (sortBy === 'Price: Low to High') return a.price - b.price;
            if (sortBy === 'Price: High to Low') return b.price - a.price;
            if (sortBy === 'Newest') return b.id - a.id;
            return b.rating - a.rating; // Most Popular
        });

    const categories = ['T-shirts', 'Shorts', 'Shirts', 'Hoodie', 'Jeans'];
    const sizes = ['XX-Small', 'X-Small', 'Small', 'Medium', 'Large', 'X-Large', 'XX-Large', '3X-Large', '4X-Large'];
    const dressStyles = ['Casual', 'Formal', 'Party', 'Gym'];
    const colors = ['#00C12B', '#F50606', '#F5DD06', '#F57906', '#06CAF5', '#063AF5', '#7D06F5', '#F506A4', '#FFFFFF', '#000000'];

    if (loading) return (
        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
            <h2>Loading products...</h2>
        </div>
    );

    if (error) return (
        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
            <h2>Error loading products!</h2>
            <p style={{ color: '#666' }}>{error}</p>
        </div>
    );

    return (
        <div style={styles.container}>
            {/* Breadcrumb */}
            <div style={styles.breadcrumb}>
                <Link to="/" style={styles.breadcrumbLink}>Home</Link>
                <span style={styles.breadcrumbSep}> › </span>
                <span>Products</span>
            </div>

            <div style={styles.content}>
                {/* Sidebar Filters */}
                <div style={styles.sidebar}>
                    <div style={styles.filterHeader}>
                        <h3 style={styles.filterTitle}>Filters</h3>
                        <span style={{ cursor: 'pointer' }}>⚙️</span>
                    </div>

                    {/* Categories */}
                    <div style={styles.filterSection}>
                        {categories.map((cat) => (
                            <div
                                key={cat}
                                onClick={() => setSelectedCategory(
                                    selectedCategory === cat ? '' : cat
                                )}
                                style={{
                                    ...styles.filterItem,
                                    fontWeight: selectedCategory === cat
                                        ? '700' : '400',
                                    color: selectedCategory === cat
                                        ? '#000' : '#666',
                                }}
                            >
                                <span>{cat}</span>
                                <span>›</span>
                            </div>
                        ))}
                    </div>

                    <div style={styles.divider}/>

                    {/* Price Range */}
                    <div style={styles.filterSection}>
                        <h4 style={styles.filterSectionTitle}>Price</h4>
                        <input
                            type="range"
                            min="50"
                            max="500"
                            value={priceRange}
                            onChange={(e) => setPriceRange(Number(e.target.value))}
                            style={styles.rangeSlider}
                        />
                        <div style={styles.priceLabels}>
                            <span>$50</span>
                            <span>${priceRange}</span>
                        </div>
                    </div>

                    <div style={styles.divider}/>

                    {/* Colors */}
                    <div style={styles.filterSection}>
                        <h4 style={styles.filterSectionTitle}>Colors</h4>
                        <div style={styles.colorsGrid}>
                            {colors.map((color) => (
                                <div
                                    key={color}
                                    style={{
                                        ...styles.colorCircle,
                                        backgroundColor: color,
                                        border: color === '#FFFFFF'
                                            ? '1px solid #ddd'
                                            : 'none',
                                    }}
                                />
                            ))}
                        </div>
                    </div>

                    <div style={styles.divider}/>

                    {/* Size */}
                    <div style={styles.filterSection}>
                        <h4 style={styles.filterSectionTitle}>Size</h4>
                        <div style={styles.sizesGrid}>
                            {sizes.map((size) => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(
                                        selectedSize === size ? '' : size
                                    )}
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

                    {/* Dress Style */}
                    <div style={styles.filterSection}>
                        <h4 style={styles.filterSectionTitle}>Dress Style</h4>
                        {dressStyles.map((style) => (
                            <div
                                key={style}
                                onClick={() => setSelectedStyle(
                                    selectedStyle === style ? '' : style
                                )}
                                style={{
                                    ...styles.filterItem,
                                    fontWeight: selectedStyle === style
                                        ? '700' : '400',
                                    color: selectedStyle === style
                                        ? '#000' : '#666',
                                }}
                            >
                                <span>{style}</span>
                                <span>›</span>
                            </div>
                        ))}
                    </div>

                    <button
                        onClick={() => {
                            setSelectedCategory('');
                            setSelectedSize('');
                            setSelectedStyle('');
                            setPriceRange(500);
                        }}
                        style={styles.applyFilterBtn}
                    >
                        Apply Filter
                    </button>
                </div>

                {/* Products Section */}
                <div style={styles.productsSection}>
                    {/* Header */}
                    <div style={styles.productsHeader}>
                        <div>
                            <h2 style={styles.productsTitle}>
                                {selectedCategory || 'All Products'}
                            </h2>
                            <p style={styles.productsCount}>
                                Showing 1-{filteredProducts.length} of{' '}
                                {filteredProducts.length} Products
                            </p>
                        </div>
                        <div style={styles.sortRow}>
                            <span style={styles.sortLabel}>Sort by:</span>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                style={styles.sortSelect}
                            >
                                <option>Most Popular</option>
                                <option>Newest</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                            </select>
                        </div>
                    </div>

                    {/* Products Grid */}
                    {filteredProducts.length === 0 ? (
                        <div style={styles.noProducts}>
                            <h3>No products found!</h3>
                            <p style={{ color: '#666' }}>
                                Try adjusting your filters.
                            </p>
                        </div>
                    ) : (
                        <div style={styles.productsGrid}>
                            {filteredProducts.map((product) => {
                                const discount = product.original_price
                                    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
                                    : null;
                                return (
                                    <Link
                                        to={`/products/${product.id}`}
                                        key={product.id}
                                        style={styles.productCard}
                                    >
                                        <div style={styles.productImageContainer}>
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                style={styles.productImage}
                                            />
                                        </div>
                                        <div style={styles.productInfo}>
                                            <h3 style={styles.productName}>
                                                {product.name}
                                            </h3>
                                            <StarRating rating={product.rating} />
                                            <div style={styles.priceRow}>
                                                <span style={styles.price}>
                                                    ${product.price}
                                                </span>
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
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    )}

                    {/* Pagination */}
                    <div style={styles.pagination}>
                        <button style={styles.pageBtn}>← Previous</button>
                        {[1, 2, 3, '...', 8, 9, 10].map((page, index) => (
                            <button
                                key={index}
                                style={{
                                    ...styles.pageNumBtn,
                                    backgroundColor: page === 1
                                        ? '#000000' : 'transparent',
                                    color: page === 1 ? '#FFFFFF' : '#000000',
                                }}
                            >
                                {page}
                            </button>
                        ))}
                        <button style={styles.pageBtn}>Next →</button>
                    </div>
                </div>
            </div>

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
    breadcrumb: {
        padding: '16px 100px',
        fontSize: '14px',
        color: '#666',
    },
    breadcrumbLink: {
        color: '#666',
        textDecoration: 'none',
    },
    breadcrumbSep: {
        margin: '0 8px',
    },
    content: {
        display: 'flex',
        gap: '24px',
        padding: '0 100px 40px',
    },
    sidebar: {
        width: '250px',
        flexShrink: 0,
        border: '1px solid #F0F0F0',
        borderRadius: '16px',
        padding: '20px',
        height: 'fit-content',
    },
    filterHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '16px',
    },
    filterTitle: {
        fontSize: '18px',
        fontWeight: '700',
        margin: 0,
    },
    filterSection: {
        padding: '16px 0',
    },
    filterSectionTitle: {
        fontSize: '16px',
        fontWeight: '700',
        margin: '0 0 12px',
    },
    filterItem: {
        display: 'flex',
        justifyContent: 'space-between',
        padding: '8px 0',
        cursor: 'pointer',
        fontSize: '14px',
    },
    divider: {
        borderTop: '1px solid #F0F0F0',
    },
    rangeSlider: {
        width: '100%',
        accentColor: '#000000',
    },
    priceLabels: {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '14px',
        marginTop: '8px',
    },
    colorsGrid: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
    },
    colorCircle: {
        width: '32px',
        height: '32px',
        borderRadius: '50%',
        cursor: 'pointer',
    },
    sizesGrid: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
    },
    sizeBtn: {
        padding: '6px 12px',
        borderRadius: '50px',
        border: 'none',
        fontSize: '12px',
        cursor: 'pointer',
    },
    applyFilterBtn: {
        width: '100%',
        padding: '12px',
        backgroundColor: '#000000',
        color: 'white',
        border: 'none',
        borderRadius: '50px',
        fontSize: '14px',
        cursor: 'pointer',
        marginTop: '16px',
    },
    productsSection: {
        flex: 1,
    },
    productsHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '24px',
    },
    productsTitle: {
        fontSize: '24px',
        fontWeight: '700',
        margin: '0 0 4px',
    },
    productsCount: {
        fontSize: '14px',
        color: '#666',
        margin: 0,
    },
    sortRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    sortLabel: {
        fontSize: '14px',
        color: '#666',
    },
    sortSelect: {
        padding: '8px 12px',
        border: '1px solid #F0F0F0',
        borderRadius: '8px',
        fontSize: '14px',
        cursor: 'pointer',
        outline: 'none',
    },
    noProducts: {
        textAlign: 'center',
        padding: '60px 20px',
    },
    productsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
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
    },
    pagination: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '8px',
        marginTop: '40px',
        paddingTop: '20px',
        borderTop: '1px solid #F0F0F0',
    },
    pageBtn: {
        padding: '8px 16px',
        border: '1px solid #F0F0F0',
        borderRadius: '8px',
        backgroundColor: 'white',
        cursor: 'pointer',
        fontSize: '14px',
    },
    pageNumBtn: {
        width: '36px',
        height: '36px',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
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

export default ProductListPage;