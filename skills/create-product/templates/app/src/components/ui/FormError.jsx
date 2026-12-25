import { Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import useShakeOnError from './useShakeOnError.js';

export default function FormError({ message }) {
  const shakeStyle = useShakeOnError(message);
  if (!message) {
    return null;
  }
  return (
    <Animated.View style={shakeStyle}>
      <View className="rounded-thumb bg-danger-soft px-4 py-3">
        <Text accessibilityRole="alert" className="font-sans-medium text-body text-danger">
          {message}
        </Text>
      </View>
    </Animated.View>
  );
}
