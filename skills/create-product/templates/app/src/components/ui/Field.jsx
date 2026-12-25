import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import PressableScale from './PressableScale.jsx';
import SolarIcon from '../icons/SolarIcon.jsx';
import palette from '../../theme/palette.json';

export default function Field({ label, secure = false, ...rest }) {
  const [hidden, setHidden] = useState(true);
  return (
    <View className="px-4 py-3">
      <Text className="font-sans-medium text-footnote text-muted">{label}</Text>
      <View className="flex-row items-center">
        <TextInput
          accessibilityLabel={label}
          secureTextEntry={secure && hidden}
          cursorColor={palette.accent}
          selectionColor={palette.accent}
          className="min-h-[34px] flex-1 p-0 font-sans-medium text-ink"
          style={{ fontSize: 17 }}
          {...rest}
        />
        {secure && (
          <PressableScale
            scaleTo={0.9}
            haptic={false}
            hitSlop={12}
            onPress={() => setHidden((current) => !current)}
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
          >
            <SolarIcon name={hidden ? 'eye-closed' : 'eye'} size={20} color={palette.muted} />
          </PressableScale>
        )}
      </View>
    </View>
  );
}
