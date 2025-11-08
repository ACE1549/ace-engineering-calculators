/**
 * Triggers haptic feedback on supported devices.
 * @param pattern - A vibration pattern. See https://developer.mozilla.org/en-US/docs/Web/API/Vibration_API#vibration_patterns
 */
export const triggerHapticFeedback = (pattern: VibratePattern = 50): void => {
  if (typeof window !== 'undefined' && 'vibrate' in navigator) {
    try {
      // Some browsers might throw an error if the user has disabled vibration.
      navigator.vibrate(pattern);
    } catch (error) {
      console.error("Haptic feedback failed:", error);
    }
  }
};
