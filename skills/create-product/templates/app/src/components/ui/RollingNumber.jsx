import { Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  useReducedMotion,
  withSpring,
} from 'react-native-reanimated';
import { spring } from '../../theme/motion.js';

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

function RollingDigit({ digit, line, className }) {
  const reduceMotion = useReducedMotion();
  const offset = useDerivedValue(() => {
    const target = -digit * line;
    return reduceMotion ? target : withSpring(target, spring.roll);
  }, [digit, line, reduceMotion]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateY: offset.value }] }));

  return (
    <View className="overflow-hidden" style={{ height: line }}>
      <Animated.View style={style}>
        {DIGITS.map((value) => (
          <Text
            key={value}
            maxFontSizeMultiplier={1}
            className={className}
            style={{ height: line, lineHeight: line, fontVariant: ['tabular-nums'] }}
          >
            {value}
          </Text>
        ))}
      </Animated.View>
    </View>
  );
}

export default function RollingNumber({ value, line, className }) {
  const digits = String(value).split('');
  return (
    <View accessible accessibilityLabel={String(value)} className="flex-row">
      {digits.map((digit, index) => (
        <RollingDigit
          key={digits.length - index}
          digit={Number(digit)}
          line={line}
          className={className}
        />
      ))}
    </View>
  );
}
