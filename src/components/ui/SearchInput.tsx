import { StyleProp, StyleSheet, TextInput, TouchableOpacity, View, ViewStyle } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import { colors } from "@/theme/colors";

type SearchInputProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  style?: StyleProp<ViewStyle>;
};

/** Barra de búsqueda con icono y botón para limpiar. */
export function SearchInput({
  value,
  onChangeText,
  placeholder = "Buscar...",
  style,
}: SearchInputProps) {
  return (
    <View style={[styles.container, style]}>
      <FontAwesome5 name="search" size={14} color={colors.gray} style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
      />
      {value !== "" && (
        <TouchableOpacity onPress={() => onChangeText("")} accessibilityLabel="Limpiar búsqueda">
          <FontAwesome5 name="times-circle" size={16} color={colors.placeholder} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginBottom: 12,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
  },
});
