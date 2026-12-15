import './Label.css';

export const Label = ({
  children,
  htmlFor,
  required = false,
  hint,
  className = '',
  ...props
}) => {
  const classes = `label ${required ? 'label--required' : ''} ${className}`.trim();

  return (
    <label htmlFor={htmlFor} className={classes} {...props}>
      {children}
      {required && (
        <span className="label__required" aria-hidden="true">*</span>
      )}
      {hint && <span className="label__hint">{hint}</span>}
    </label>
  );
};