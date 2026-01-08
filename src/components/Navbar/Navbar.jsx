import React from "react";
import { getImageUrl } from "../../utils";
import styles from "./Navbar.module.css";

const Navbar = () => {
  return (
    <div className={styles.navbar}>
      <div>
        <img
          src={getImageUrl("navbar/logo.png")}
          alt="Company Logo"
          className={styles.logoImg}
        />
      </div>
      <ul className={styles.menuItems}>
        <li>Home</li>
        <li>Men</li>
        <li>Women</li>
        <li>Kids</li>
        <li>Sales</li>
        <li>Gift Voucher</li>
      </ul>
      <div className={styles.carts}>
        <img
          src={getImageUrl("navbar/carts.png")}
          alt="card icon"
          className={styles.cartIcon}
        />
        <div className={styles.cartCount}>0</div>
        <img
          src={getImageUrl("navbar/user.png")}
          alt="card icon"
          className={styles.userIcon}
        />
      </div>
    </div>
  );
};

export default Navbar;
