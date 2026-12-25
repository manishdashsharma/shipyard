import * as Haptics from 'expo-haptics';

const ERROR_GAP_MS = 500;
let lastErrorAt = 0;

const ignoreUnsupported = () => undefined;

export const tapHaptic = () => {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(ignoreUnsupported);
};

export const errorHaptic = () => {
  const now = Date.now();
  if (now - lastErrorAt < ERROR_GAP_MS) {
    return;
  }
  lastErrorAt = now;
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(ignoreUnsupported);
};
