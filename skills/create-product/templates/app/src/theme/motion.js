import { Easing } from 'react-native-reanimated';

export const duration = {
  fast: 150,
  base: 250,
  slow: 400,
};

export const spring = {
  press: { damping: 18, stiffness: 520, mass: 0.4 },
  roll: { damping: 26, stiffness: 300, mass: 0.6 },
};

export const easing = {
  out: Easing.bezier(0.22, 1, 0.36, 1),
  shake: Easing.inOut(Easing.quad),
};
