import React, { useState } from "react";
import { getImageUrl } from "../../utils";
import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const [menu, setMenu] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className={styles.navbar}>
      <div>
        <img
          src={getImageUrl("navbar/logo.png")}
          alt="Company Logo"
          className={styles.logoImg}
        />
        <Link to="/">
          <img
            src={getImageUrl("navbar/textlogo.png")}
            alt="text title"
            className={styles.mobileTitle}
          />
        </Link>
      </div>
      <div className={styles.menu}>
        <img
          src={
            menuOpen
              ? getImageUrl("navbar/close.png")
              : getImageUrl("navbar/menu.png")
          }
          className={styles.menuBtn}
          alt="menu button"
          onClick={() => setMenuOpen(!menuOpen)}
        />
        <ul
          className={styles.menuItems + (menuOpen ? " " + styles.menuOpen : "")}
          onClick={() => setMenuOpen(false)}
        >
          <li
            onClick={() => {
              setMenu("home");
            }}
          >
            <Link to="/">Home</Link>
            {menu === "home" ? <hr /> : <></>}
          </li>
          <li
            onClick={() => {
              setMenu("men");
            }}
          >
            <Link to="/men">Men</Link>
            {menu === "men" ? <hr /> : <></>}
          </li>
          <li
            onClick={() => {
              setMenu("women");
            }}
          >
            <Link to="/women">Women</Link>
            {menu === "women" ? <hr /> : <></>}
          </li>
          <li
            onClick={() => {
              setMenu("kids");
            }}
          >
            <Link to="/kids">Kids</Link>
            {menu === "kids" ? <hr /> : <></>}
          </li>
          <li
            onClick={() => {
              setMenu("sales");
            }}
          >
            <Link to="/sales">Sales</Link>
            {menu === "sales" ? <hr /> : <></>}
          </li>
          <li
            onClick={() => {
              setMenu("voucher");
            }}
          >
            <Link to="/voucher">Voucher</Link>
            {menu === "voucher" ? <hr /> : <></>}
          </li>
        </ul>
      </div>

      <div className={styles.carts}>
        <Link to="/cart">
          <img
            src={getImageUrl("navbar/carts.png")}
            alt="card icon"
            className={styles.cartIcon}
          />
        </Link>
        <div className={styles.cartCount}>0</div>
        <Link to="/login">
          <img
            src={getImageUrl("navbar/user.png")}
            alt="card icon"
            className={styles.userIcon}
          />
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
