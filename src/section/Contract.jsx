import './Contract.css';
import { useState } from 'react';
import resumeFile from '../File/thanadul_resume.pdf';

const email = 'thanadul.sod.work@gmail.com';

const channels = [
  { title: 'LinkedIn', value: 'linkedin.com/in/thanadul-sodsangsook-780346456', href: 'https://www.linkedin.com/in/thanadul-sodsangsook-780346456' },
  { title: 'GitHub', value: 'github.com/ThwDog', href: 'https://github.com/ThwDog' },
  { title: 'LeetCode', value: 'leetcode.com/u/ThwDog', href: 'https://leetcode.com/u/ThwDog/' },
  { title: 'YouTube', value: '@td_gd2765', href: 'https://www.youtube.com/@td_gd2765/videos' },
  { title: 'YouTube (work)', value: '@ThwDog_Work', href: 'https://www.youtube.com/@ThwDog_Work' },
];

function Contract() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  };

  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Contact</p>
          <h1>Let&apos;s talk about your next game</h1>
          <p>I am open to game developer opportunities and collaborations. Email is the best way to reach me.</p>
        </div>
      </div>

      <div className="wrap section">
        <div className="panel email-card">
          <p className="contact-title">Email</p>
          <p className="email-address">{email}</p>
          <div className="actions">
            <a className="btn btn-primary" href={`mailto:${email}`}>Send an email</a>
            <button type="button" className="btn" onClick={copyEmail}>
              {copied ? 'Copied ✓' : 'Copy address'}
            </button>
            <a className="btn" href={resumeFile} download>Download résumé</a>
          </div>
        </div>

        <ul className="contact-list">
          {channels.map((channel) => (
            <li key={channel.title}>
              <a className="panel contact-card" href={channel.href} target="_blank" rel="noopener noreferrer">
                <span className="contact-title">{channel.title}</span>
                <span className="contact-value">{channel.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default Contract;
