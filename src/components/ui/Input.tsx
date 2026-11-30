import type { ComponentProps } from "react";
import { StyleProp, StyleSheet, Text, TextInput, TextStyle, View, ViewStyle } from "react-native";

import { colors } from "@/theme/colors";

type TextInputProps = ComponentProps<typeof TextInput>;

type InputProps = Omit<TextInputProps, "style"> & {
  label?: string;
  readOnly?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<TextStyle>;
};

/** Campo de texto con etiqueta y modo solo lectura. */
export function Input({
  label,
  readOnly = false,
  containerStyle,
  style,
  editable,
  ...rest
}: InputProps) {
  return (
    <View style={containerStyle}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        {...rest}
        style={[styles.input, readOnly && styles.readonly, style]}
        editable={readOnly ? false : editable}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.textMuted,
    marginBottom: 5,
    letterSpacing: 0.5,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.text,
    backgroundColor: colors.white,
  },
  readonly: {
    backgroundColor: colors.background,
    color: colors.textMuted,
  },
});
