import React from 'react';
import styles from './LeftNavBar.module.scss';

function LeftNavBar() {
  const songs = [
    'The Real Slim Shady',
    'Houdini',
    'Lose Yourself'
  ];

  return (
    <nav className={styles.leftNav}>
      <ul className={styles.songList}>
        {songs.map((song, index) => (
          <li key={index} className={styles.songItem}>
            {song}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default LeftNavBar;