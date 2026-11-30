import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import { colors } from "@/theme/colors";

type SelectFieldProps = {
  label?: string;
  value: string | null;
  placeholder: string;
  onPress: () => void;
};

/** Selector que abre otra vista (modal, picker, etc.). */
export function SelectField({ label, value, placeholder, onPress }: SelectFieldProps) {
  return (
    <View>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TouchableOpacity style={styles.field} onPress={onPress} accessibilityRole="button">
        <Text style={value ? styles.value : styles.placeholder}>{value ?? placeholder}</Text>
        <FontAwesome5 name="chevron-right" size={14} color={colors.textMuted} />
      </TouchableOpacity>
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
  field: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    backgroundColor: colors.white,
  },
  placeholder: {
    color: colors.placeholder,
    fontSize: 14,
  },
  value: {
    color: colors.text,
    fontWeight: "600",
    fontSize: 14,
  },
});
