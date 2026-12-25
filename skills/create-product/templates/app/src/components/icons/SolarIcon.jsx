import { createElement } from 'react';
import Svg, { Circle, ClipPath, Defs, Ellipse, G, Mask, Path, Rect } from 'react-native-svg';
import solar from './solar.json';
import palette from '../../theme/palette.json';

const TAGS = {
  circle: Circle,
  clipPath: ClipPath,
  defs: Defs,
  ellipse: Ellipse,
  g: G,
  mask: Mask,
  path: Path,
  rect: Rect,
};
const SMALL_ICON = 16;
const SMALL_STROKE = 2;

const drawNodes = (nodes, strokeWidth) =>
  nodes.map(({ tag, props, children }, index) =>
    createElement(
      TAGS[tag],
      {
        key: index,
        ...props,
        ...(strokeWidth && props.strokeWidth ? { strokeWidth } : null),
      },
      children.length > 0 ? drawNodes(children, strokeWidth) : undefined,
    ),
  );

export default function SolarIcon({ name, size = 24, color = palette.ink, filled = false }) {
  const icon = solar[name];
  const nodes = filled && icon.bold ? icon.bold : icon.linear;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" color={color} fill="none">
      {drawNodes(nodes, size <= SMALL_ICON ? SMALL_STROKE : null)}
    </Svg>
  );
}
