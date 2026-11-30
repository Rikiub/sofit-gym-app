import type { ComponentProps } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { FontAwesome5 } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors } from "@/theme/colors";

type IconName = ComponentProps<typeof FontAwesome5>["name"];

const TAB_ICONS: Record<string, IconName> = {
  Inicio: "home",
  Perfil: "user",
  Asistencias: "clipboard-list",
};

/**
 * Barra inferior de la app: iconos sólidos, línea roja en la pestaña activa
 * y altura ajustada al safe area para no quedar cortada.
 */
export function AppTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom + 6 }]}>
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const options = descriptors[route.key]?.options;
        const label = options?.tabBarLabel ?? options?.title ?? route.name;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({ type: "tabLongPress", target: route.key });
        };

        const color = focused ? colors.primary : colors.gray;

        return (
          <TouchableOpacity
            key={route.key}
            style={[styles.item, focused && styles.itemActive]}
            onPress={onPress}
            onLongPress={onLongPress}
            accessibilityRole="button"
            accessibilityLabel={options?.tabBarAccessibilityLabel}
            accessibilityState={focused ? { selected: true } : {}}
          >
            <FontAwesome5 name={TAB_ICONS[route.name] ?? "circle"} size={18} color={color} />
            <Text style={[styles.label, { color }]} numberOfLines={1}>
              {typeof label === "string" ? label : route.name}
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
});
