import { useState, useRef, useEffect } from 'react'
import './MultiSelect.css'

export const MultiSelect = ({
  options = [],
  value = [],
  onChange,
  placeholder = '',
  disabled = false,
  className = '',
}) => {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    };
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey)
  }, [])

  const toggleOption = (optionValue) => {
    const next = value.includes(optionValue)
      ? value.filter(v => v !== optionValue)
      : [...value, optionValue]
    onChange?.(next)
  };

  const summary = (() => {
    if (value.length === 0) return placeholder;
    if (value.length === 1) {
      return options.find(o => o.value === value[0])?.label ?? '1 выбран'
    }
    return `Выбрано: ${value.length}`
  })();

  return (
    <div
      className={`multiselect ${disabled ? 'multiselect--disabled' : ''} ${className}`.trim()}
      ref={ref}
    >
      <button
        type="button"
        className="multiselect__trigger"
        onClick={() => !disabled && setOpen(o => !o)}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className={value.length ? 'multiselect__value' : 'multiselect__placeholder'}>
          {summary}
        </span>
        <span className={`multiselect__arrow ${open ? 'multiselect__arrow--open' : ''}`}>▾</span>
      </button>

      {open && (
        <ul className="multiselect__menu" role="listbox" aria-multiselectable="true">
          {options.map(option => {
            const checked = value.includes(option.value);
            return (
              <li
                key={option.value}
                role="option"
                aria-selected={checked}
                className={`multiselect__option ${checked ? 'multiselect__option--checked' : ''}`}
                onClick={() => toggleOption(option.value)}
              >
                <span className={`multiselect__checkbox ${checked ? 'multiselect__checkbox--checked' : ''}`}>
                  {checked && '✓'}
                </span>
                {option.label}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};