import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import palette from '../../theme/palette.json';

const WASH = [palette.wash, palette.ground];
const TAB_BAR_CLEARANCE = 96;

export default function Screen({ title, subtitle, children }) {
  const insets = useSafeAreaInsets();
  return (
    <View className="flex-1 bg-ground">
      <LinearGradient colors={WASH} style={[styles.wash, { height: insets.top + 150 }]} />
      <KeyboardAvoidingView behavior="padding" className="flex-1">
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingTop: insets.top + 24,
            paddingBottom: insets.bottom + TAB_BAR_CLEARANCE,
            paddingHorizontal: 16,
            gap: 16,
          }}
        >
          <View>
            <Text accessibilityRole="header" className="font-sans-bold text-display text-ink">
              {title}
            </Text>
            {subtitle && <Text className="font-sans text-headline text-muted">{subtitle}</Text>}
          </View>
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  wash: { position: 'absolute', top: 0, left: 0, right: 0 },
});
