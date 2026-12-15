import { useId } from 'react';
import { Label } from './Label';
import './Textarea.css';

export const Textarea = ({
  label,
  error,
  value = '',
  onChange,
  maxLength,
  showCount = false,
  rows = 4,
  resize = 'vertical',
  disabled = false,
  id,
  className = '',
  ...props
}) => {
  const generatedId = useId();
  const textareaId = id || generatedId;

  const count = typeof value === 'string' ? value.length : 0;

  return (
    <div className={`textarea-wrapper ${error ? 'textarea-wrapper--error' : ''}`.trim()}>
      {label && (
        <Label htmlFor={textareaId} required={props.required}>
          {label}
        </Label>
      )}

      <textarea
        id={textareaId}
        className={`textarea ${className}`.trim()}
        value={value}
        onChange={onChange}
        maxLength={maxLength}
        rows={rows}
        disabled={disabled}
        style={{ resize }}
        aria-invalid={!!error}
        {...props}
      />

      <div className="textarea__meta">
        {error && <span className="textarea__error">{error}</span>}
        {showCount && maxLength && (
          <span className={`textarea__count ${count >= maxLength ? 'textarea__count--full' : ''}`}>
            {count}/{maxLength}
          </span>
        )}
      </div>
    </div>
  )
}