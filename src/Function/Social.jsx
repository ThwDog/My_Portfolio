import './Social.css';

const icons = {
  github: 'M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z',
  itch: 'M7 6h10a5 5 0 0 1 5 5v3a4 4 0 0 1-7.2 2.4L14 15.5h-4l-.8.9A4 4 0 0 1 2 14v-3a5 5 0 0 1 5-5zm0 3v1.5H5.5v2H7V14h2v-1.5h1.5v-2H9V9zm9 .2a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zm2.2 2.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z',
  linkedin: 'M4.5 3.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM2.6 9.5h3.8V21H2.6zM9 9.5h3.6v1.6a4 4 0 0 1 3.6-1.9c3.8 0 4.5 2.5 4.5 5.7V21h-3.8v-5.4c0-1.3 0-2.9-1.8-2.9s-2.3 1.4-2.3 2.8V21H9z',
  email: 'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.6L20 7H4z',
};

const links = [
  ['github', 'GitHub', 'https://github.com/ThwDog'],
  ['itch', 'itch.io', 'https://thwdog.itch.io/'],
  ['linkedin', 'LinkedIn', 'https://www.linkedin.com/in/thanadul-sodsangsook-780346456'],
  ['email', 'Email', 'mailto:thanadul.sod.work@gmail.com'],
];

export default function Social() {
  return (
    <ul className="social">
      {links.map(([icon, label, href]) => (
        <li key={icon}>
          <a href={href} aria-label={label} title={label} target={icon === 'email' ? undefined : '_blank'} rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[icon]} fillRule="evenodd" /></svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
