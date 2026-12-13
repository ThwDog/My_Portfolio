import './Header.css';
import { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import GitHubCalendar from 'react-github-calendar';
import photo from './Image/MyPhoto.jpg';
import resumeFile from './File/thanadul_resume.pdf';
import { data } from './Data.jsx';
import Grid from './Function/Grid.jsx';
import BugHunt from './Function/BugHunt.jsx';

const featured = ['light-to-the-ashes', 'donkey-kong', 'mailman'];

const numbers = [
  [String(data.length), 'game and code projects'],
  ['4+', 'years using Unity and C#'],
  ['2', 'Global Game Jams'],
  ['3.75', 'GPA, Rangsit University'],
];

const strengths = [
  {
    title: 'Gameplay programming',
    text: 'Playable 2D and 3D games in Unity and C#: platformers, shooters, puzzle, turn-based and first-person.',
    proof: ['donkey-kong', 'Donkey Kong Remake'],
  },
  {
    title: 'Shaders and VFX',
    text: 'I can carry a look from code to screen, having worked as programmer, VFX artist and shader programmer on one game.',
    proof: ['light-to-the-ashes', 'Light to the Ashes'],
  },
  {
    title: 'Maintainable code',
    text: 'I apply design patterns such as Visitor, Facade, Observer, Singleton and FSM to keep systems easy to change.',
    proof: ['turtle-fly-system', 'TurtleFly System'],
  },
  {
    title: 'Team delivery',
    text: 'Used to deadlines and teamwork: game jams, an NSC contest entry and my current role at Ascend.',
    proof: ['swepp-girl', 'Swepp Girl'],
  },
];

const green = {
  dark: ['#1b3128', '#14553b', '#1d7a54', '#2ba56f', '#3fcf8e'],
  light: ['#e3ede8', '#b5ddc9', '#73bf9c', '#2f9a6d', '#0f7650'],
};

function Header() {
  const { theme } = useOutletContext();
  const [playing, setPlaying] = useState(false);
  const featuredWork = data.filter((work) => featured.includes(work.slug));

  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div>
            <p className="hero-status">Open to game developer opportunities</p>
            <h1>
              I turn game ideas into <span>playable builds.</span>
            </h1>
            <p className="hero-summary">
              I&apos;m Thanadul Sodsangsook, a game developer in Thailand working with Unity and C#,
              currently at Ascend Co., Ltd. I handle gameplay code, shaders and VFX.
            </p>
            <div className="actions">
              <Link className="btn btn-primary" to="/Contract">Hire me</Link>
              <Link className="btn" to="/MyWork">See my work</Link>
              <a className="btn" href={resumeFile} download>Download résumé</a>
            </div>
          </div>
          <figure className="hero-photo">
            <img src={photo} alt="Portrait of Thanadul Sodsangsook" />
            <figcaption>
              <strong>Thanadul Sodsangsook</strong>
              <span>Game Developer · Nonthaburi</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <ul className="wrap numbers">
        {numbers.map(([value, label]) => (
          <li key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </li>
        ))}
      </ul>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Why hire me</p>
              <h2 className="section-title">What I bring to your team</h2>
            </div>
          </div>
          <div className="strengths">
            {strengths.map((item) => (
              <div className="panel strength reveal" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <Link className="text-link" to={`/MyWork/${item.proof[0]}`}>See {item.proof[1]} →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Proof of work</p>
              <h2 className="section-title">Selected projects</h2>
            </div>
            <Link className="text-link" to="/MyWork">All {data.length} projects →</Link>
          </div>
          <Grid data={featuredWork} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Code</p>
              <h2 className="section-title">GitHub activity</h2>
            </div>
            <a className="text-link" href="https://github.com/ThwDog" target="_blank" rel="noopener noreferrer">
              github.com/ThwDog →
            </a>
          </div>
          <div className="panel github-calendar reveal">
            <GitHubCalendar username="thwdog" colorScheme={theme} theme={green} />
          </div>
          <p className="github-note">
            I normally work in private repositories, so this graph does not reflect my real workload.
          </p>

          <div className="demo">
            <div>
              <h3>A small demo I built for this site</h3>
              <p>A canvas game with its own game loop, collision and scoring, written in React.</p>
            </div>
            <button type="button" className="btn" aria-expanded={playing} onClick={() => setPlaying(!playing)}>
              {playing ? 'Close demo' : 'Play demo'}
            </button>
          </div>
          {playing && <BugHunt />}
        </div>
      </section>

      <section className="wrap cta reveal">
        <h2>Looking for a game developer?</h2>
        <p>Tell me about the role or project. I would be glad to talk.</p>
        <div className="actions">
          <Link className="btn btn-primary" to="/Contract">Get in touch</Link>
          <a className="btn" href={resumeFile} download>Download résumé</a>
        </div>
      </section>
    </>
  );
}

export default Header;
