import { Pressable } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { tapHaptic } from '../../lib/haptics.js';
import { spring } from '../../theme/motion.js';

export default function PressableScale({
  scaleTo = 0.97,
  haptic = true,
  onPress,
  className,
  style,
  children,
  ...rest
}) {
  const reduceMotion = useReducedMotion();
  const scale = useSharedValue(1);
  const pressStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const springTo = (target) => {
    if (!reduceMotion) {
      scale.set(withSpring(target, spring.press));
    }
  };

  const press = (event) => {
    if (haptic) {
      tapHaptic();
    }
    onPress?.(event);
  };

  return (
    <Animated.View style={pressStyle}>
      <Pressable
        accessibilityRole="button"
        onPress={press}
        onPressIn={() => springTo(scaleTo)}
        onPressOut={() => springTo(1)}
        className={className}
        style={style}
        {...rest}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}
