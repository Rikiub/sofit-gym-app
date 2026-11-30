import { StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import { colors } from "@/theme/colors";

export type ToastType = "success" | "error";

type ToastProps = {
  visible: boolean;
  message: string;
  type?: ToastType;
  style?: StyleProp<ViewStyle>;
};

/** Notificación flotante temporal. */
export function Toast({ visible, message, type = "success", style }: ToastProps) {
  if (!visible) return null;

  const isError = type === "error";

  return (
    <View
      style={[styles.toast, isError ? styles.error : styles.success, style]}
      accessibilityRole="alert"
    >
      <FontAwesome5
        name={isError ? "exclamation-circle" : "check-circle"}
        size={16}
        color={colors.white}
      />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: "absolute",
    top: 70,
    left: 16,
    right: 16,
    zIndex: 999,
    padding: 13,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    elevation: 6,
  },
  success: {
    backgroundColor: colors.success,
  },
  error: {
    backgroundColor: colors.primary,
  },
  text: {
    color: colors.white,
    fontWeight: "600",
    fontSize: 13,
    flex: 1,
  },
});
