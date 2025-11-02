import React from 'react';
import { Link } from 'react-router';
import { songsData } from '../../assets/data/songs';
import styles from './LeftNavBar.module.scss';

function LeftNavBar() {
  return (
    <nav className={styles.leftNav}>
      <ul className={styles.songList}>
        {songsData.map((song) => (
          <li key={song.id} className={styles.songItem}>
            <Link className={styles.songLink} to={`/songs/${song.id}`}>{song.title}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default LeftNavBar;
