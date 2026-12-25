import { View } from 'react-native';
import TabBarItem from './TabBarItem.jsx';
import { elevation } from '../../theme/elevation.js';

const MIN_BOTTOM_GAP = 10;
const ICONS = {
  index: 'home-2',
  account: 'user-rounded',
};

export default function TabBar({ state, descriptors, emitter, navigateToTab, insets }) {
  const focusedKey = state.routes[state.index]?.key;

  const openTab = (route) => {
    const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
    if (focusedKey !== route.key && !event.defaultPrevented) {
      navigateToTab(route.key);
    }
  };

  return (
    <View
      pointerEvents="box-none"
      className="absolute bottom-0 left-0 right-0 items-center"
      style={{ paddingBottom: Math.max(insets.bottom, MIN_BOTTOM_GAP) }}
    >
      <View
        accessibilityRole="tablist"
        className="h-[58px] flex-row items-center rounded-full bg-surface px-2"
        style={elevation.floating}
      >
        {state.routes.map((route) => (
          <TabBarItem
            key={route.key}
            label={descriptors[route.key].options.title}
            icon={ICONS[route.name]}
            focused={focusedKey === route.key}
            onPress={() => openTab(route)}
          />
        ))}
      </View>
    </View>
  );
}
