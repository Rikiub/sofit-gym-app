import { Text, View } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import type { Toast } from "@/types/asistencia";

import { colors, styles } from "./styles";

type ToastMessageProps = {
  toast: Toast;
};

export function ToastMessage({ toast }: ToastMessageProps) {
  if (!toast.visible) return null;

  const isError = toast.type === "error";

  return (
    <View style={[styles.toast, isError ? styles.toastError : styles.toastSuccess]}>
      <FontAwesome5
        name={isError ? "exclamation-circle" : "check-circle"}
        size={16}
        color={colors.white}
      />
      <Text style={styles.toastText}>{toast.message}</Text>
    </View>
  );
}
