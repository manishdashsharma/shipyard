import { Text, View } from 'react-native';
import Animated, { FadeInDown, useReducedMotion } from 'react-native-reanimated';
import SolarIcon from '../icons/SolarIcon.jsx';
import { duration, easing } from '../../theme/motion.js';

const STAGGER_MS = 32;
const STAGGER_ROWS = 8;

const enteringAt = (index) =>
  FadeInDown.delay(Math.min(index, STAGGER_ROWS) * STAGGER_MS)
    .duration(duration.base)
    .easing(easing.out)
    .withInitialValues({ opacity: 0, transform: [{ translateY: 6 }] });

export default function ListRow({ icon, title, meta, index = 0 }) {
  const reduceMotion = useReducedMotion();
  return (
    <Animated.View entering={reduceMotion ? undefined : enteringAt(index)}>
      <View className="min-h-[60px] flex-row items-center gap-3 px-4 py-3">
        <View className="h-10 w-10 items-center justify-center rounded-full bg-field">
          <SolarIcon name={icon} size={20} />
        </View>
        <View className="flex-1">
          <Text numberOfLines={1} className="font-sans-semibold text-headline text-ink">
            {title}
          </Text>
          {meta && (
            <Text numberOfLines={1} className="font-sans text-body text-muted">
              {meta}
            </Text>
          )}
        </View>
      </View>
    </Animated.View>
  );
}
