import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { duration } from '../../theme/motion.js';

export default function Skeleton({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const opacity = useSharedValue(1);
  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));

  useEffect(() => {
    if (!reduceMotion) {
      opacity.set(withRepeat(withTiming(0.5, { duration: duration.slow * 2 }), -1, true));
    }
    return () => cancelAnimation(opacity);
  }, [opacity, reduceMotion]);

  return (
    <Animated.View style={style}>
      <View className={`rounded-[8px] bg-line ${className}`} />
    </Animated.View>
  );
}
