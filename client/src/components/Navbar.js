import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/actions/authActions";

const Navbar = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <>
      {/* TOP BAR */}
      <div style={styles.topBar}>
        Sign up and get 20% off your first order
      </div>

      {/* MAIN NAV */}
      <nav style={styles.nav}>
        {/* LOGO */}
        <Link to="/" style={styles.logo}>SHOP.CO</Link>

        {/* HAMBURGER for mobile */}
        <button
          style={styles.hamburger}
          className="hamburger-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* MENU */}
        <div style={{
          ...styles.menu,
          display: menuOpen ? 'flex' : undefined,
        }} className="navbar-menu">
          <Link to="/products" style={styles.link}>Shop</Link>
          <Link to="#" style={styles.link}>On Sale</Link>
          <Link to="#" style={styles.link}>New Arrivals</Link>
          <Link to="#" style={styles.link}>Brands</Link>
        </div>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search for products..."
          style={styles.search}
          className="navbar-search"
        />

        {/* RIGHT SIDE */}
        <div style={styles.right}>
          <Link to="/cart" style={styles.icon}>🛒</Link>
          {user ? (
            <>
              <span style={styles.username}>👤 {user.username}</span>
              <button onClick={handleLogout} style={styles.logout}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" style={styles.icon}>👤</Link>
          )}
        </div>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div style={styles.mobileMenu}>
          <Link to="/products" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Shop</Link>
          <Link to="#" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>On Sale</Link>
          <Link to="#" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>New Arrivals</Link>
          <Link to="#" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Brands</Link>
        </div>
      )}
    </>
  );
};

const styles = {
  topBar: {
    background: "black",
    color: "white",
    textAlign: "center",
    padding: "8px",
    fontSize: "0.85rem",
  },
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "1rem 2rem",
    background: "white",
    borderBottom: "1px solid #eee",
    flexWrap: "wrap",
    gap: "10px",
  },
  logo: {
    fontSize: "1.5rem",
    fontWeight: "900",
    textDecoration: "none",
    color: "black",
    letterSpacing: "-1px",
  },
  hamburger: {
    display: "none",
    background: "none",
    border: "none",
    fontSize: "1.5rem",
    cursor: "pointer",
    '@media (max-width: 768px)': {
      display: "block",
    }
  },
  menu: {
    display: "flex",
    gap: "1.5rem",
    alignItems: "center",
  },
  link: {
    textDecoration: "none",
    color: "black",
    fontSize: "0.95rem",
  },
  search: {
    padding: "8px 15px",
    borderRadius: "20px",
    border: "1px solid #ddd",
    width: "250px",
    backgroundColor: "#F0F0F0",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  },
  icon: {
    fontSize: "1.2rem",
    textDecoration: "none",
    color: "black",
  },
  username: {
    fontSize: "0.9rem",
    fontWeight: "600",
  },
  logout: {
    padding: "5px 12px",
    border: "none",
    background: "black",
    color: "white",
    borderRadius: "20px",
    cursor: "pointer",
    fontSize: "0.85rem",
  },
  mobileMenu: {
    display: "flex",
    flexDirection: "column",
    backgroundColor: "white",
    padding: "1rem 2rem",
    borderBottom: "1px solid #eee",
    gap: "1rem",
  },
  mobileLink: {
    textDecoration: "none",
    color: "black",
    fontSize: "1rem",
    padding: "8px 0",
    borderBottom: "1px solid #F0F0F0",
  },
};

export default Navbar;