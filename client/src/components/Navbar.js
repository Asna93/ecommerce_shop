import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/actions/authActions";

const Navbar = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    setDropdownOpen(false);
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
          className="hamburger-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* MENU */}
        <div style={styles.menu} className="navbar-menu">
          <Link to="/products" style={styles.link}>Shop ▾</Link>
          <Link to="/products?sale=true" style={styles.link}>On Sale</Link>
          <Link to="/products?new=true" style={styles.link}>New Arrivals</Link>
          <Link to="/products" style={styles.link}>Brands</Link>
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
            <div style={styles.userDropdown}>
              <div
                style={styles.avatar}
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                👤 {user.username} ▾
              </div>
              {dropdownOpen && (
                <div style={styles.dropdownMenu}>
                  <Link
                    to="/orders"
                    style={styles.dropdownItem}
                    onClick={() => setDropdownOpen(false)}
                  >
                    My Orders
                  </Link>
                  <button
                    onClick={handleLogout}
                    style={styles.dropdownItem}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" style={styles.icon}>👤</Link>
          )}
        </div>

      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div style={styles.mobileMenu}>
          <Link
            to="/products"
            style={styles.mobileLink}
            onClick={() => setMenuOpen(false)}
          >
            Shop
          </Link>
          <Link
            to="#"
            style={styles.mobileLink}
            onClick={() => setMenuOpen(false)}
          >
            On Sale
          </Link>
          <Link
            to="#"
            style={styles.mobileLink}
            onClick={() => setMenuOpen(false)}
          >
            New Arrivals
          </Link>
          <Link
            to="#"
            style={styles.mobileLink}
            onClick={() => setMenuOpen(false)}
          >
            Brands
          </Link>
          {user && (
            <button
              onClick={handleLogout}
              style={styles.mobileLogout}
            >
              Logout
            </button>
          )}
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
    position: "relative",
  },
  logo: {
    fontSize: "1.5rem",
    fontWeight: "900",
    textDecoration: "none",
    color: "black",
    letterSpacing: "-1px",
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
    border: "none",
    width: "250px",
    backgroundColor: "#F0F0F0",
    outline: "none",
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
  userDropdown: {
    position: "relative",
  },
  avatar: {
    fontSize: "0.9rem",
    fontWeight: "600",
    cursor: "pointer",
    padding: "6px 12px",
    borderRadius: "20px",
    border: "1px solid #eee",
    display: "flex",
    alignItems: "center",
    gap: "4px",
  },
  dropdownMenu: {
    position: "absolute",
    right: "0",
    top: "44px",
    backgroundColor: "white",
    border: "1px solid #eee",
    borderRadius: "10px",
    padding: "8px",
    minWidth: "150px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    zIndex: 1000,
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  dropdownItem: {
    padding: "8px 16px",
    borderRadius: "6px",
    textDecoration: "none",
    color: "#000000",
    fontSize: "14px",
    border: "none",
    background: "none",
    cursor: "pointer",
    textAlign: "left",
    width: "100%",
    display: "block",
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
  mobileLogout: {
    padding: "8px 0",
    background: "none",
    border: "none",
    color: "red",
    fontSize: "1rem",
    cursor: "pointer",
    textAlign: "left",
  },
};

export default Navbar;