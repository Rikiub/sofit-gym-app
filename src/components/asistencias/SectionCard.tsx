import type { ComponentProps, ReactNode } from "react";
import { Text, View } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import { colors, styles } from "./styles";

type SectionCardProps = {
  icon: ComponentProps<typeof FontAwesome5>["name"];
  title: string;
  iconColor?: string;
  children: ReactNode;
};

/** Tarjeta blanca con encabezado (icono + título), usada en todas las pestañas. */
export function SectionCard({
  icon,
  title,
  iconColor = colors.primary,
  children,
}: SectionCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <FontAwesome5 name={icon} size={16} color={iconColor} />
        <Text style={styles.cardTitle}>{title}</Text>
      </View>
      <View style={styles.cardBody}>{children}</View>
    </View>
  );
}
