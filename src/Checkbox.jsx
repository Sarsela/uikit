import { useEffect, useRef } from 'react'
import './Checkbox.css'

export const Checkbox = ({
  checked = false,
  onChange,
  label,
  disabled = false,
  indeterminate = false,
  className = '',
  ...props
}) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  return (
    <label
      className={`checkbox ${disabled ? 'checkbox--disabled' : ''} ${className}`.trim()}
    >
      <input
        ref={inputRef}
        type="checkbox"
        className="checkbox__input"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        {...props}
      />
      <span className="checkbox__box" aria-hidden="true">
        {indeterminate ? (
          <span className="checkbox__dash" />
        ) : (
          checked && <span className="checkbox__check">✓</span>
        )}
      </span>
      {label && <span className="checkbox__label">{label}</span>}
    </label>
  )
}