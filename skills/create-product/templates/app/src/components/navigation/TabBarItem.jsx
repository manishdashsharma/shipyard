import PressableScale from '../ui/PressableScale.jsx';
import SolarIcon from '../icons/SolarIcon.jsx';
import palette from '../../theme/palette.json';

export default function TabBarItem({ label, icon, focused, onPress }) {
  return (
    <PressableScale
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected: focused }}
      onPress={onPress}
      scaleTo={0.84}
      className="h-12 w-[64px] items-center justify-center"
    >
      <SolarIcon
        name={icon}
        color={focused ? palette.accent : palette.ink}
        filled={focused}
      />
    </PressableScale>
  );
}
