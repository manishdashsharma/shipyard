import { buttonStyles } from './buttonStyles.js';
import SolarIcon from '../icons/SolarIcon.jsx';
import Spinner from './Spinner.jsx';

export default function Button({
  type = 'button',
  variant,
  icon,
  loading = false,
  disabled = false,
  className,
  children,
  ...rest
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading}
      className={buttonStyles(variant, className)}
      {...rest}
    >
      {loading ? <Spinner size={18} /> : icon && <SolarIcon name={icon} size={19} />}
      {children}
    </button>
  );
}
