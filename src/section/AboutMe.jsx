import './AboutMe.css';
import StackTree from '../Function/StackTree.jsx';
import { experience, education, skills, languages } from '../Profile.js';

function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <li key={item.title}>
          <p className="timeline-period">{item.period}</p>
          <h3>{item.title}</h3>
          <p className="timeline-place">{item.place}</p>
          {item.text && <p className="timeline-text">{item.text}</p>}
          {item.tags && (
            <ul className="tags">
              {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

function AboutMe() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Profile</p>
          <h1>About me</h1>
          <p>A game developer who likes knowing how things work, and then building them.</p>
        </div>
      </div>

      <div className="wrap section about">
        <section className="panel reveal">
          <h2>My story</h2>
          <p className="about-profile">
            I have always been fascinated by how games work. Watching my older sister play sparked
            my interest: I would wonder how NPCs moved or how certain mechanics were built. That early
            curiosity became a passion for game development, and I want to create games that people
            can lose themselves in, just as I did as a child.
          </p>
        </section>

        <div className="about-columns">
          <section className="panel reveal">
            <h2>Experience</h2>
            <Timeline items={experience} />
          </section>
          <section className="panel reveal">
            <h2>Education</h2>
            <Timeline items={education} />
          </section>
        </div>

        <section>
          <h2>Skills</h2>
          {skills.filter((group) => group.sections).map((group) => (
            <StackTree key={group.title} title={group.title} sections={group.sections} />
          ))}
          <div className="skill-grid">
            {skills.filter((group) => !group.sections).map((group) => (
              <div className="panel reveal" key={group.title}>
                <h3>{group.title}</h3>
                <ul className="rows">
                  {group.items.map(([name, level]) => (
                    <li key={name}>
                      <span>{name}</span>
                      {level && <span className="level">{level}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="panel reveal">
          <h2>Languages</h2>
          <ul className="languages">
            {languages.map(([name, level]) => (
              <li key={name}>
                <strong>{name}</strong>
                <span>{level}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}

export default AboutMe;
