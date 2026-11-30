import { StyleProp, StyleSheet, Text, TextStyle } from "react-native";

import { colors } from "@/theme/colors";

type EmptyStateProps = {
  message: string;
  style?: StyleProp<TextStyle>;
};

/** Mensaje centrado para listas o secciones sin datos. */
export function EmptyState({ message, style }: EmptyStateProps) {
  return <Text style={[styles.text, style]}>{message}</Text>;
}

const styles = StyleSheet.create({
  text: {
    textAlign: "center",
    color: colors.placeholder,
    paddingVertical: 20,
  },
});
