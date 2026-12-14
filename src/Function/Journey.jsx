import './Journey.css';
import { Link } from 'react-router-dom';
import { experience, education } from '../Profile.js';

const steps = [experience[0], education[0], experience[1], education[1]];

export default function Journey() {
  return (
    <ol className="journey">
      {steps.map((step) => (
        <li key={step.title} className="reveal">
          <h3>{step.title}</h3>
          <p className="journey-place">{step.place} ({step.period})</p>
          {step.text && <p>{step.text}</p>}
          {step.tags && <p>{step.tags.join(' · ')}</p>}
          <Link className="btn btn-light" to="/AboutMe">View details</Link>
        </li>
      ))}
    </ol>
  );
}
