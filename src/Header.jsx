import './Header.css';
import { useEffect, useRef, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import GitHubCalendar from 'react-github-calendar';
import photo from './Image/MyPhoto.jpg';
import resumeFile from './File/thanadul_resume.pdf';
import { data } from './Data.jsx';
import Grid from './Function/Grid.jsx';
import BugHunt from './Function/BugHunt.jsx';
import Particles from './Function/Particles.jsx';
import Journey from './Function/Journey.jsx';
import { skills } from './Profile.js';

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

const teal = {
  dark: ['#232826', '#0f4f46', '#0d7566', '#139c87', '#17b8a0'],
  light: ['#e8ecec', '#b3e0d9', '#6cc4b6', '#23a08e', '#0b7d6d'],
};

const roles = [
  ['Gameplay', 'Programmer'],
  ['Unity', 'Developer'],
  ['Shader', 'Programmer'],
  ['VFX', 'Artist'],
];

function Header() {
  const { theme } = useOutletContext();
  const [playing, setPlaying] = useState(false);
  const featuredWork = data.filter((work) => featured.includes(work.slug));
  const [role, setRole] = useState(0);
  const intro = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setInterval(() => setRole((current) => (current + 1) % roles.length), 2600);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <section className="hero band-dark">
        <Particles />
        <div className="hero-center">
          <h1>Thanadul <span>Sodsangsook</span></h1>
          <p className="hero-role" key={role}>
            <span>{roles[role][0]}</span> {roles[role][1]}
          </p>
        </div>
        <button
          type="button"
          className="hero-scroll"
          aria-label="Scroll to introduction"
          onClick={() => intro.current.scrollIntoView({ behavior: 'smooth' })}
        >
          <span />
        </button>
      </section>

      <section className="section intro" ref={intro}>
        <div className="wrap intro-inner">
          <div>
            <p className="hero-status">Open to game developer opportunities</p>
            <h2>
              I turn game ideas into <span>playable builds.</span>
            </h2>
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
      <ul className="wrap numbers">
        {numbers.map(([value, label]) => (
          <li key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </li>
        ))}
      </ul>
      </section>

      <section className="section band-dark">
        <div className="wrap">
          <div className="section-head">
            <h2 className="section-title">My journey</h2>
          </div>
          <Journey />
        </div>
      </section>

      <section className="section band-dark band-continue">
        <div className="wrap">
          <div className="section-head">
            <h2 className="section-title">Selected projects</h2>
          </div>
          <Grid data={featuredWork} />
          <p className="more">
            <Link className="btn btn-light" to="/MyWork">All {data.length} projects</Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="section-title">Skills</h2>
          </div>
          <div className="skill-columns">
            {skills.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.sections
                    ? group.sections.map(([heading, items, note]) => (
                        <li key={heading}>
                          {heading}
                          <span> — {items.map(([name, confident]) => (confident ? `${name} ★` : name)).join(', ')}{note && ` (${note.replace(/\.$/, '')})`}</span>
                        </li>
                      ))
                    : group.items.map(([name, level]) => (
                        <li key={name}>
                          {name}
                          {level && <span> — {level}</span>}
                        </li>
                      ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-dark">
        <div className="wrap">
          <div className="section-head">
            <h2 className="section-title">In motion</h2>
            <p>Light to the Ashes, a puzzle and story game I programmed and made effects and shaders for.</p>
          </div>
          <div className="trailer">
            <iframe
              src="https://www.youtube-nocookie.com/embed/pz4bCJTtc5w"
              title="Light to the Ashes video"
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="section-title">What I bring</h2>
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
            <h2 className="section-title">GitHub activity</h2>
            <a className="text-link" href="https://github.com/ThwDog" target="_blank" rel="noopener noreferrer">
              github.com/ThwDog →
            </a>
          </div>
          <div className="panel github-calendar reveal">
            <GitHubCalendar username="thwdog" colorScheme={theme} theme={teal} />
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

      <section className="section band-dark cta">
        <div className="wrap reveal">
          <p>Looking for a game developer?</p>
          <p>Tell me about the role or project. I would be glad to talk.</p>
          <div className="actions">
            <Link className="btn btn-light" to="/Contract">Get in touch</Link>
            <a className="btn" href={resumeFile} download>Download résumé</a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Header;
