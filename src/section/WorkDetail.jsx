import './WorkDetail.css';
import { Link, useParams } from 'react-router-dom';
import { data } from '../Data.jsx';
import YouTubeVideo from '../Function/YoutubeLoad.jsx';

function WorkDetail() {
  const { workId } = useParams();
  // Older links used the position in the list (/MyWork/0), so keep them working.
  const work = data.find((item) => item.slug === workId) ?? data[workId];

  if (!work) {
    return (
      <div className="wrap section">
        <h1>Project not found</h1>
        <p><Link className="text-link" to="/MyWork">Back to all projects</Link></p>
      </div>
    );
  }

  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <Link className="back-link" to="/MyWork">← All projects</Link>
          <h1>{work.name}</h1>
          <p>{work.status}</p>
        </div>
      </div>

      <div className="wrap section detail">
        <div className="detail-media">
          {work.youtube ? (
            <div className="detail-youtube">
              <YouTubeVideo videoId={work.youtube} title={work.name} />
            </div>
          ) : work.video ? (
            <video key={work.slug} src={work.video} autoPlay muted loop playsInline controls />
          ) : (
            <img src={work.gif || work.img} alt={work.name} />
          )}
        </div>

        <aside className="panel detail-info">
          <h2>Overview</h2>
          <p>{work.dis}</p>
          {work.role && (
            <>
              <h2>My role</h2>
              <p>{work.role}</p>
            </>
          )}
          <ul className="tags">
            {work.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
          <div className="actions">
            {work.itch && <a className="btn btn-primary" href={work.itch} target="_blank" rel="noopener noreferrer">Play on Itch.io</a>}
            {work.link && <a className="btn" href={work.link} target="_blank" rel="noopener noreferrer">{work.linkLabel ?? 'View on GitHub'}</a>}
          </div>
        </aside>
      </div>
    </>
  );
}

export default WorkDetail;
