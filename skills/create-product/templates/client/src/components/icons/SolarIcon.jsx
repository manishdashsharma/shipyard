import { createElement } from 'react';
import solar from './solar.json';

const SMALL_ICON = 16;
const SMALL_STROKE = 2;

const drawNodes = (nodes, strokeWidth) =>
  nodes.map(({ tag, props, children }, index) =>
    createElement(
      tag,
      {
        key: index,
        ...props,
        ...(strokeWidth && props.strokeWidth ? { strokeWidth } : null),
      },
      children.length > 0 ? drawNodes(children, strokeWidth) : undefined,
    ),
  );

export default function SolarIcon({ name, size = 24, filled = false, className }) {
  const icon = solar[name];
  const nodes = filled && icon.bold ? icon.bold : icon.linear;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {drawNodes(nodes, size <= SMALL_ICON ? SMALL_STROKE : null)}
    </svg>
  );
}
