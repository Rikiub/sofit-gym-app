import type { ComponentProps } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import { colors } from "@/theme/colors";
import type { AsistenciaTab } from "@/types/asistencia";

import { styles } from "./styles";

type TabConfig = {
  key: AsistenciaTab;
  label: string;
  icon: ComponentProps<typeof FontAwesome5>["name"];
};

const TABS: TabConfig[] = [
  { key: "control", label: "Control", icon: "clipboard-check" },
  { key: "historial", label: "Historial", icon: "history" },
  { key: "ocupacion", label: "Franjas", icon: "chart-bar" },
];

type AsistenciaTabBarProps = {
  activeTab: AsistenciaTab;
  onChange: (tab: AsistenciaTab) => void;
};

export function AsistenciaTabBar({ activeTab, onChange }: AsistenciaTabBarProps) {
  return (
    <View style={styles.tabBar}>
      {TABS.map((tab) => {
        const isActive = activeTab === tab.key;
        return (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tabItem, isActive && styles.tabItemActive]}
            onPress={() => onChange(tab.key)}
          >
            <FontAwesome5
              name={tab.icon}
              size={18}
              color={isActive ? colors.primary : colors.gray}
            />
            <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>{tab.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
