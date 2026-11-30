import { StyleSheet } from "react-native";

import { colors } from "@/theme/colors";

/** Estilos propios de la pantalla de perfil. */
export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: 14,
    paddingBottom: 30,
  },
  spacedField: {
    marginBottom: 12,
  },
  inputMultiline: {
    minHeight: 72,
    textAlignVertical: "top",
  },
  summaryBody: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: colors.white,
    fontSize: 20,
    fontWeight: "700",
  },
  summaryInfo: {
    flex: 1,
  },
  summaryName: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.text,
  },
  summaryDetail: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 3,
  },
  actionsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 4,
  },
  actionButton: {
    flex: 1,
  },
});
