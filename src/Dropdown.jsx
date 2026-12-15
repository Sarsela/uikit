import { useState, useRef, useEffect } from 'react';
import './Dropdown.css';

export const Dropdown = ({
  trigger, 
  children,
  align = 'left',
  color = '#166866',
  className = '',
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <div className={`dropdown ${className}`.trim()} ref={ref}>
      <button
        type="button"
        className="dropdown__trigger"
        onClick={() => setOpen(o => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        {trigger}
        <span className={`dropdown__arrow ${open ? 'dropdown__arrow--open' : ''}`}>
          ▾
        </span>
      </button>

      {open && (
        <div className={`dropdown__menu dropdown__menu--${align}`} role="menu">
          {children}
        </div>
      )}
    </div>
  );
};