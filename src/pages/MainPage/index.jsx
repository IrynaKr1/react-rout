import React from 'react';
import { useParams } from 'react-router';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import LeftNavBar from '../../components/LeftNavBar';
import MainContent from '../../components/MainContent';
import Home from '../../components/HomeComponent';
import styles from './MainPage.module.scss';

function MainPage() {
  const { songId } = useParams();

  return (
    <div className={styles.app}>
      <Header />
      <div className={styles.contentWrapper}>
        <LeftNavBar />
        {songId ? <MainContent /> : <Home />}
      </div>
      <Footer />
    </div>
  );
}

export default MainPage;
