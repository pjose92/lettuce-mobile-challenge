import { StyleSheet, Text, View } from "react-native";
import { COLORS, SPACING, BADGE, TYPOGRAPHY } from "../constants/theme";

export function NewBadge() {
  return (
    <View style={styles.badge}>
      <Text style={styles.text}>NEW!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: "absolute",
    top: 7,
    left: SPACING.xs,
    zIndex: 10,
    elevation: 10,

    width: BADGE.width,
    height: BADGE.height,

    backgroundColor: COLORS.lettucePrimary,
    borderRadius: BADGE.borderRadius,

    justifyContent: "center",
    alignItems: "center",
  },

  text: {
    color: COLORS.white,
    fontSize: TYPOGRAPHY.badge.fontSize,
    fontWeight: "400",
    lineHeight: TYPOGRAPHY.badge.lineHeight,
    letterSpacing: TYPOGRAPHY.badge.letterSpacing,
    textAlign: "center",
  },
});
