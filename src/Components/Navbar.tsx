import React from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";

const Navbar: React.FC = () => {
  return (
    <nav className={styles.navbarContainer}>
      <div className={styles.linkContainer}>
        <Link href="/" className={styles.link}>
          Home
        </Link>
        <Link href="/login" className={styles.link}>
          Login
        </Link>
        <Link href="/todos" className={styles.link}>
          Todos
        </Link>
        <Link href="/products" className={styles.link}>
          Products
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
