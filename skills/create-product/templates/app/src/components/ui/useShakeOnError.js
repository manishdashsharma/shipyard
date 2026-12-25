import { useEffect } from 'react';
import {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { errorHaptic } from '../../lib/haptics.js';
import { easing } from '../../theme/motion.js';

const STEP = { duration: 45, easing: easing.shake };
const OFFSETS = [-8, 8, -5, 5, -2, 0];

export default function useShakeOnError(error) {
  const reduceMotion = useReducedMotion();
  const offset = useSharedValue(0);
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: offset.value }] }));

  useEffect(() => {
    if (!error) {
      return;
    }
    errorHaptic();
    if (!reduceMotion) {
      offset.set(withSequence(...OFFSETS.map((target) => withTiming(target, STEP))));
    }
  }, [error, offset, reduceMotion]);

  return style;
}
