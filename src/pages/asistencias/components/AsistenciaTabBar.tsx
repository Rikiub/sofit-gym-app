import type { ComponentProps } from "react";
import { FontAwesome5 } from "@expo/vector-icons";

import { TabBar, type TabBarItem } from "@/components/ui/TabBar";

import type { AsistenciaTab } from "../types";

type IconName = ComponentProps<typeof FontAwesome5>["name"];

const TABS: { key: AsistenciaTab; label: string; icon: IconName }[] = [
  { key: "control", label: "Control", icon: "clipboard-check" },
  { key: "historial", label: "Historial", icon: "history" },
  { key: "ocupacion", label: "Franjas", icon: "chart-bar" },
];

const ITEMS: TabBarItem<AsistenciaTab>[] = TABS.map((tab) => ({
  key: tab.key,
  label: tab.label,
  icon: (color) => <FontAwesome5 name={tab.icon} size={18} color={color} />,
}));

type AsistenciaTabBarProps = {
  activeTab: AsistenciaTab;
  onChange: (tab: AsistenciaTab) => void;
};

export function AsistenciaTabBar({
  activeTab,
  onChange,
}: AsistenciaTabBarProps) {
  return <TabBar items={ITEMS} activeKey={activeTab} onChange={onChange} />;
}
