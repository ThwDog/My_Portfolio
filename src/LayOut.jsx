import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import NavBar from './Function/NavBar';

export default function LayOut() {
  const { pathname } = useLocation();
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0a1410' : '#f5f8f6');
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
          <p>© {new Date().getFullYear()} Thanadul Sodsangsook</p>
          <ul>
            <li><a href="https://www.linkedin.com/in/thanadul-sodsangsook-780346456" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href="https://github.com/ThwDog" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href="https://leetcode.com/u/ThwDog/" target="_blank" rel="noopener noreferrer">LeetCode</a></li>
            <li><Link to="/Contract">Contact</Link></li>
          </ul>
        </div>
      </footer>
    </>
  );
}
