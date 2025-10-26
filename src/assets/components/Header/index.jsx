import React from 'react';
import styles from './Header.module.scss';

function Header() {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.logo}>
          <img src='Eminem_logo.png' alt='Eminem logo' />
        </div>
        <nav className={styles.navLinks}>
          <ul>
            <li className={styles.navLink}>Home</li>
            <li className={styles.navLink}>Songs</li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Header;
