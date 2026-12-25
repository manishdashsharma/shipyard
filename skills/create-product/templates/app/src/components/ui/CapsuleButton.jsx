import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import PressableScale from './PressableScale.jsx';
import SolarIcon from '../icons/SolarIcon.jsx';
import { elevation } from '../../theme/elevation.js';
import palette from '../../theme/palette.json';

const VARIANTS = {
  primary: { box: 'bg-accent', color: palette['on-accent'] },
  secondary: { box: 'bg-field', color: palette.ink },
  danger: { box: 'bg-danger-soft', color: palette.danger },
};
const GRADIENT = [palette['accent-top'], palette.accent];

export default function CapsuleButton({
  title,
  onPress,
  variant = 'primary',
  icon,
  loading = false,
  disabled = false,
}) {
  const { box, color } = VARIANTS[variant];
  const primary = variant === 'primary';
  const blocked = disabled || loading;
  return (
    <PressableScale
      onPress={onPress}
      disabled={blocked}
      accessibilityLabel={title}
      accessibilityState={{ disabled: blocked, busy: loading }}
      className={`h-[52px] overflow-hidden rounded-full ${box} ${blocked ? 'opacity-60' : ''}`}
      style={primary && !blocked ? elevation.primary : undefined}
    >
      {primary && (
        <LinearGradient colors={GRADIENT} style={StyleSheet.absoluteFill} pointerEvents="none" />
      )}
      <View className="flex-1 flex-row items-center justify-center gap-2 px-5">
        {loading ? (
          <ActivityIndicator size="small" color={color} />
        ) : (
          <>
            {icon && <SolarIcon name={icon} size={19} color={color} />}
            <Text numberOfLines={1} className="font-sans-semibold text-title" style={{ color }}>
              {title}
            </Text>
          </>
        )}
      </View>
    </PressableScale>
  );
}
