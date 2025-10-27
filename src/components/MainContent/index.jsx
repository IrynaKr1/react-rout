import { useParams } from 'react-router';
import { songsData } from '../../assets/data/songs';
import styles from './MainContent.module.scss';

function MainContent() {
  const { songId } = useParams();

  const song = songsData.find((s) => s.id === songId) || songsData[0];

  return (
    <main className={styles.mainContent}>
      <h1 className={styles.title}>{song.title.toUpperCase()}</h1>

      {song.link && song.link.length > 0 && (
        <div className={styles.links}>
          <a
            href={song.link[0]}
            target='_blank'
            rel='noopener noreferrer'
            className={styles.youtubeLink}
          >
            ▶ Watch on YouTube
          </a>
        </div>
      )}

      {song.lyrics.map((section, index) => (
        <div key={index} className={styles.lyricsSection}>
          <div className={styles.lyricsBlock}>
            {section.text.map((line, lineIndex) => (
              <p key={lineIndex}>{line}</p>
            ))}
          </div>

          {section.image && (
            <img
              src={section.image}
              alt={song.title}
              className={styles.image}
            />
          )}
        </div>
      ))}

      <section className={styles.facts}>
        <h2>Interesting Facts</h2>
        <ul>
          {song.facts.map((fact, index) => (
            <li key={index}>{fact}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default MainContent;
