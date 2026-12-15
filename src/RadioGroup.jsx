import './RadioGroup.css'

export const RadioGroup = ({
  options = [],
  value,
  onChange,
  name, 
  disabled = false,
  className = '',
}) => {
  return (
    <div
      className={`radio-group ${disabled ? 'radio-group--disabled' : ''} ${className}`.trim()}
      role="radiogroup"
    >
      {options.map(option => {
        const isDisabled = disabled || option.disabled
        const checked = option.value === value

        return (
          <label
            key={option.value}
            className={`radio ${checked ? 'radio--checked' : ''} ${
              isDisabled ? 'radio--disabled' : ''
            }`.trim()}
          >
            <input
              type="radio"
              className="radio__input"
              name={name}
              value={option.value}
              checked={checked}
              disabled={isDisabled}
              onChange={() => onChange?.(option.value)}
            />
            <span className="radio__circle" aria-hidden="true" />
            <span className="radio__label">{option.label}</span>
          </label>
        )
      })}
    </div>
  )
};