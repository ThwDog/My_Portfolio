import './FilterMenu.css';
import { useEffect, useRef, useState } from 'react';

// One button that shows the current choice and opens a list of the others.
function FilterMenu({ label, options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const trigger = useRef(null);
  const current = options.find((option) => option.id === value) ?? options[0];

  const close = () => {
    setOpen(false);
    trigger.current.focus();
  };

  useEffect(() => {
    if (!open) return undefined;
    root.current.querySelector('[aria-pressed="true"]')?.focus();
    const onPointerDown = (event) => {
      if (!root.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const onKeyDown = (event) => {
    if (!open) return;
    if (event.key === 'Escape') {
      close();
      return;
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    const items = [...root.current.querySelectorAll('.filter-menu-list button')];
    const step = event.key === 'ArrowDown' ? 1 : -1;
    const index = items.indexOf(document.activeElement);
    items[(index + step + items.length) % items.length].focus();
  };

  // Tabbing out of the menu closes it.
  const onBlur = (event) => {
    if (event.relatedTarget && !root.current.contains(event.relatedTarget)) setOpen(false);
  };

  return (
    <div className="filter-menu" ref={root} onKeyDown={onKeyDown} onBlur={onBlur}>
      <button
        type="button"
        ref={trigger}
        className="filter-menu-trigger"
        aria-expanded={open}
        aria-label={`${label}: ${current.label}`}
        onClick={() => setOpen(!open)}
      >
        {current.label}
        <span className="filter-menu-chevron" aria-hidden="true" />
      </button>

      {open && (
        <div className="filter-menu-list" role="group" aria-label={label}>
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={option === current}
              onClick={() => {
                onChange(option.id);
                close();
              }}
            >
              <span className="filter-menu-icon" aria-hidden="true">{option.icon}</span>
              {option.label}
              <span className="filter-menu-count">{option.count}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default FilterMenu;
