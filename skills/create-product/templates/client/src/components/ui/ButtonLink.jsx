import { Link } from 'react-router-dom';
import { buttonStyles } from './buttonStyles.js';

export default function ButtonLink({ variant, className, children, ...rest }) {
  return (
    <Link className={buttonStyles(variant, className)} {...rest}>
      {children}
    </Link>
  );
}
