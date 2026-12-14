import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import NavBar from './Function/NavBar';
import Social from './Function/Social';

export default function LayOut() {
  const { pathname } = useLocation();
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#0f1110');
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage can be blocked; the choice just is not remembered.
    }
  };

  return (
    <>
      <NavBar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Outlet context={{ theme }} />
      </main>
      <footer className="footer">
        <div className="wrap">
          <ul className="footer-contact">
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 22s7-6.4 7-12a7 7 0 0 0-14 0c0 5.600 7 12 7 12z" />
                <circle cx="12" cy="10" r="2.500" />
              </svg>
              <span>Nonthaburi, Thailand</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 9.500 12 3l9 6.500V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM3 10l9 6 9-6" />
              </svg>
              <a href="mailto:thanadul.sod.work@gmail.com">thanadul.sod.work@gmail.com</a>
            </li>
          </ul>
          <ul className="footer-links">
            <li><a href="https://www.linkedin.com/in/thanadul-sodsangsook-780346456" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href="https://github.com/ThwDog" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href="https://leetcode.com/u/ThwDog/" target="_blank" rel="noopener noreferrer">LeetCode</a></li>
            <li><Link to="/Contract">Contact</Link></li>
          </ul>
          <p>© {new Date().getFullYear()} Thanadul Sodsangsook</p>
        </div>
      </footer>
      <Social />
    </>
  );
}
