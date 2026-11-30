import type { ReactNode } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { colors } from "@/theme/colors";

export type TabBarItem<Key extends string = string> = {
  key: Key;
  label: string;
  /** Recibe el color del estado activo para que cada pantalla elija su icono. */
  icon: (color: string) => ReactNode;
  accessibilityLabel?: string;
};

type TabBarProps<Key extends string> = {
  items: TabBarItem<Key>[];
  activeKey: Key;
  onChange: (key: Key) => void;
  onLongPress?: (key: Key) => void;
  /** Alto reservado para el safe area inferior (barra de navegación principal). */
  bottomInset?: number;
};

/**
 * Barra de pestañas compartida: icono sólido, etiqueta y línea roja sobre la
 * pestaña activa. Se usa tanto en la navegación principal como en las
 * pestañas internas de Asistencias.
 */
export function TabBar<Key extends string>({
  items,
  activeKey,
  onChange,
  onLongPress,
  bottomInset = 0,
}: TabBarProps<Key>) {
  return (
    <View style={[styles.bar, { paddingBottom: bottomInset + 6 }]}>
      {items.map((item) => {
        const focused = item.key === activeKey;
        const color = focused ? colors.primary : colors.gray;

        return (
          <TouchableOpacity
            key={item.key}
            style={[styles.item, focused && styles.itemActive]}
            onPress={() => onChange(item.key)}
            onLongPress={onLongPress ? () => onLongPress(item.key) : undefined}
            accessibilityRole="button"
            accessibilityLabel={item.accessibilityLabel}
            accessibilityState={focused ? { selected: true } : {}}
          >
            {item.icon(color)}

            <Text
              style={[styles.label, focused && styles.labelActive, { color }]}
              numberOfLines={1}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorder,
    paddingHorizontal: 12,
    paddingTop: 4,
  },
  item: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    borderTopWidth: 2,
    borderTopColor: "transparent",
  },
  itemActive: {
    borderTopColor: colors.primary,
  },
  label: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: "600",
    marginTop: 4,
  },
  labelActive: {
    fontWeight: "700",
  },
});
