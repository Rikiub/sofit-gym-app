import { StyleSheet } from "react-native";

import { colors } from "@/theme/colors";

/**
 * Estilos propios de la pantalla de asistencias.
 * Los estilos de tarjetas, botones, campos, modales y métricas viven en
 * `@/components/ui`.
 */
export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  // Header
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: 18,
    paddingVertical: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    color: colors.white,
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 10,
  },
  badgeMode: {
    backgroundColor: colors.badgeBackground,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeModeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: "700",
  },

  // Contenido
  scrollContent: {
    padding: 14,
    paddingBottom: 30,
  },
  rowInputs: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 6,
  },
  rowInputItem: {
    flex: 1,
  },
  spacedInput: {
    marginBottom: 10,
  },
  spacedButton: {
    marginTop: 10,
  },

  // Listado de entradas
  entryRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  entryInfo: {
    flex: 1,
  },
  entryName: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.text,
  },
  entrySub: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  entryTime: {
    fontWeight: "700",
    color: colors.primary,
    fontSize: 13,
  },
  actionGroup: {
    flexDirection: "row",
    gap: 6,
  },
  btnEdit: {
    backgroundColor: colors.warning,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 14,
  },
  btnDelete: {
    backgroundColor: colors.danger,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 14,
  },

  // Historial
  statsGrid: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
  },
  lastVisitBox: {
    flex: 0,
    marginBottom: 14,
  },
  statValueSmall: {
    fontSize: 15,
  },
  indexBadge: {
    backgroundColor: colors.background,
    color: colors.textMuted,
    fontWeight: "700",
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: "hidden",
  },
  historyInfo: {
    flex: 1,
    marginLeft: 10,
  },
  historyRight: {
    alignItems: "flex-end",
  },

  // Ocupación
  franjaBox: {
    marginBottom: 16,
  },
  franjaTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  franjaIcon: {
    width: 22,
  },
  franjaTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.text,
  },
  franjaCount: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
  },
  progressBg: {
    height: 10,
    backgroundColor: colors.background,
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 10,
  },

  // Barra de pestañas
  tabBar: {
    flexDirection: "row",
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorder,
    paddingVertical: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 4,
  },
  tabItemActive: {
    borderTopWidth: 2,
    borderTopColor: colors.primary,
  },
  tabLabel: {
    fontSize: 11,
    color: colors.gray,
    marginTop: 4,
    fontWeight: "600",
  },
  tabLabelActive: {
    color: colors.primary,
    fontWeight: "700",
  },

  // Modales
  modalBodyFlex: {
    flex: 1,
    padding: 14,
  },
  modalActions: {
    flexDirection: "row",
    gap: 10,
  },
  flexButton: {
    flex: 1,
  },
  clientItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  vencimientoText: {
    fontSize: 11,
    color: colors.success,
    fontWeight: "600",
    marginTop: 2,
  },
  btnSelectBadge: {
    backgroundColor: colors.gray,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  btnSelectBadgeText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: "700",
  },
  deleteBody: {
    padding: 20,
    alignItems: "center",
  },
  deleteIcon: {
    marginVertical: 12,
  },
  deleteQuestion: {
    fontWeight: "700",
    fontSize: 16,
    marginBottom: 12,
    color: colors.text,
    textAlign: "center",
  },
  deleteSummary: {
    backgroundColor: colors.cardHeader,
    padding: 14,
    borderRadius: 12,
    width: "100%",
  },
  deleteText: {
    fontSize: 13,
    color: colors.text,
    marginBottom: 4,
  },
  deleteTextStrong: {
    fontWeight: "700",
  },
  deleteActions: {
    marginTop: 18,
    width: "100%",
  },
});
