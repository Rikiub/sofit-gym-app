import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { TabBar } from "@/components/ui/TabBar";

/**
 * Adapta la barra inferior de React Navigation al componente compartido
 * `TabBar`. Los iconos vienen de las `options` de cada pantalla.
 */
export function AppTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const activeRoute = state.routes[state.index];

  const onChange = (key: string) => {
    const route = state.routes.find((item) => item.key === key);
    if (!route) return;

    const event = navigation.emit({
      type: "tabPress",
      target: route.key,
      canPreventDefault: true,
    });

    if (!(route.key === activeRoute?.key) && !event.defaultPrevented) {
      navigation.navigate(route.name, route.params);
    }
  };

  const onLongPress = (key: string) => {
    navigation.emit({ type: "tabLongPress", target: key });
  };

  const items = state.routes.map((route, index) => {
    const focused = state.index === index;
    const options = descriptors[route.key]?.options;
    const label = options?.tabBarLabel ?? options?.title;

    return {
      key: route.key,
      label: typeof label === "string" ? label : route.name,
      accessibilityLabel: options?.tabBarAccessibilityLabel,
      icon: (color: string) =>
        options?.tabBarIcon?.({ focused, color, size: 18 }),
    };
  });

  return (
    <TabBar
      items={items}
      activeKey={activeRoute?.key ?? ""}
      onChange={onChange}
      onLongPress={onLongPress}
      bottomInset={insets.bottom}
    />
  );
}
