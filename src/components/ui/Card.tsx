import type { ComponentProps, ReactNode } from "react";
import { StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import { colors } from "@/theme/colors";

type IconName = ComponentProps<typeof FontAwesome5>["name"];

type CardProps = {
  title?: string;
  icon?: IconName;
  iconColor?: string;
  headerRight?: ReactNode;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  bodyStyle?: StyleProp<ViewStyle>;
};

/** Tarjeta blanca con encabezado opcional (icono + título + acción). */
export function Card({
  title,
  icon,
  iconColor = colors.primary,
  headerRight,
  children,
  style,
  bodyStyle,
}: CardProps) {
  const hasHeader = Boolean(title || headerRight);

  return (
    <View style={[styles.card, style]}>
      {hasHeader && (
        <View style={styles.header}>
          {icon && <FontAwesome5 name={icon} size={16} color={iconColor} />}
          {title ? <Text style={styles.title}>{title}</Text> : null}
          {headerRight}
        </View>
      )}
      <View style={[styles.body, bodyStyle]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    overflow: "hidden",
    elevation: 2,
  },
  header: {
    backgroundColor: colors.cardHeader,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },
  body: {
    padding: 16,
  },
});
