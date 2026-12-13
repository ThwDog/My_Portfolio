import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './Grid.css';

const GridCard = ({ slug, status, name, img, gif, video, poster = 1, dis, role, tags, link, linkLabel = 'GitHub', itch }) => {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const play = () => videoRef.current?.play().catch(() => {});
  const pause = () => videoRef.current?.pause();

  // Videos are large: mouse users preview on hover, touch users press the button.
  const hover = (action) => (event) => {
    if (event.pointerType === 'mouse') action();
  };

  return (
    <article className="card reveal" onPointerEnter={hover(play)} onPointerLeave={hover(pause)}>
      <div className="card-media">
        {video ? (
          <video
            ref={videoRef}
            src={`${video}#t=${poster}`}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
        ) : (
          <img src={gif || img} alt="" loading="lazy" decoding="async" />
        )}
        {video && (
          <button type="button" className="card-preview" onClick={playing ? pause : play}>
            {playing ? '❚❚ Pause' : '▶ Preview'}
          </button>
        )}
      </div>
      <div className="card-body">
        <p className="card-status">{status}</p>
        <h3 className="card-title">
          <Link to={`/MyWork/${slug}`}>{name}</Link>
        </h3>
        <p className="card-text">{dis}</p>
        {role && <p className="card-role"><strong>My role:</strong> {role}</p>}
        <ul className="tags">
          {tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <div className="card-footer">
          <span className="card-more" aria-hidden="true">View project →</span>
          <div className="card-links">
            {link && <a href={link} target="_blank" rel="noopener noreferrer">{linkLabel}</a>}
            {itch && <a href={itch} target="_blank" rel="noopener noreferrer">Itch.io</a>}
          </div>
        </div>
      </div>
    </article>
  );
};

const Grid = ({ data }) => (
  <div className="grid">
    {data.map((item) => <GridCard key={item.slug} {...item} />)}
  </div>
);

export default Grid;
