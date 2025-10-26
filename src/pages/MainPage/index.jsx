import React from 'react';
import Header from '../../assets/components/Header';
import Footer from '../../assets/components/Footer';
import LeftNavBar from '../../assets/components/LeftNavBar';
import MainContent from '../../assets/components/MainContent';
import styles from './MainPage.module.scss';

function MainPage() {
  return (
    <div className={styles.app}>
      <Header />
      <div className={styles.contentWrapper}>
        <LeftNavBar />
        <MainContent />
      </div>
      <Footer />
    </div>
  );
}

export default MainPage;
