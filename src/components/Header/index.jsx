import React from 'react';
import styles from './Header.module.scss';
import { Link } from 'react-router';

function Header() {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.logo}>
          <img src='/Eminem_logo.png' alt='Eminem logo' />
        </div>
        <nav className={styles.navLinks}>
          <ul>
            <li className={styles.navLink}>
              <Link to='/'>Home</Link>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Header;
