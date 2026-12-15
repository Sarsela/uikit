import './Skeleton.css';

export const Skeleton = ({
  width,
  height = '1em',
  radius = '4px',
  className = '',
  ...props
}) => {
  const style = {
    width: width ?? '100%',
    height,
    borderRadius: radius,
  };

  return (
    <span
      className={`skeleton ${className}`.trim()}
      style={style}
      aria-hidden="true"
      {...props}
    />
  );
};