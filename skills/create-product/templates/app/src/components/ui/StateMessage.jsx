import { Text, View } from 'react-native';
import SolarIcon from '../icons/SolarIcon.jsx';
import palette from '../../theme/palette.json';

export default function StateMessage({ icon, title, body, children }) {
  return (
    <View className="items-center px-6 py-10">
      <View className="mb-3 h-14 w-14 items-center justify-center rounded-full bg-accent-soft">
        <SolarIcon name={icon} size={26} color={palette.accent} />
      </View>
      <Text className="text-center font-sans-semibold text-title text-ink">{title}</Text>
      {body && <Text className="mt-1 text-center font-sans text-body text-muted">{body}</Text>}
      {children && <View className="mt-4 self-stretch">{children}</View>}
    </View>
  );
}
