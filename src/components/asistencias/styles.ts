import { StyleSheet } from "react-native";

export const colors = {
  primary: "#C62828",
  primaryDark: "#B71C1C",
  danger: "#dc3545",
  warning: "#ffc107",
  success: "#2e7d32",
  info: "#17a2b8",
  text: "#1e2a3a",
  textMuted: "#5a6e7a",
  gray: "#6c757d",
  placeholder: "#8898aa",
  border: "#cfdfe8",
  divider: "#eef2f6",
  cardBorder: "#edf2f7",
  cardHeader: "#fafbfc",
  background: "#f1f5f9",
  white: "#fff",
  overlay: "rgba(0,0,0,0.5)",
  badgeBackground: "rgba(255,255,255,0.2)",
} as const;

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

  // Cards
  scrollContent: {
    padding: 14,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    overflow: "hidden",
    elevation: 2,
  },
  cardHeader: {
    backgroundColor: colors.cardHeader,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },
  cardBody: {
    padding: 16,
  },

  // Formularios
  label: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.textMuted,
    marginBottom: 5,
    letterSpacing: 0.5,
  },
  selectButton: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    backgroundColor: colors.white,
  },
  selectTextPlaceholder: {
    color: colors.placeholder,
    fontSize: 14,
  },
  selectTextActive: {
    color: colors.text,
    fontWeight: "600",
    fontSize: 14,
  },
  rowInputs: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 6,
  },
  rowInputItem: {
    flex: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.text,
    backgroundColor: colors.white,
  },
  inputMargin: {
    marginBottom: 10,
  },
  inputReadonly: {
    backgroundColor: colors.background,
    color: colors.textMuted,
  },

  // Botones
  btnPrimary: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 13,
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  btnPrimaryText: {
    color: colors.white,
    fontWeight: "700",
    fontSize: 14,
  },
  btnSecondary: {
    backgroundColor: colors.gray,
    borderRadius: 14,
    paddingVertical: 11,
    marginTop: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  btnSecondaryText: {
    color: colors.white,
    fontWeight: "700",
    fontSize: 13,
  },
  btnDanger: {
    backgroundColor: colors.danger,
  },
  flexButton: {
    flex: 1,
    marginTop: 0,
  },

  // Búsqueda
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
  },
  searchIcon: {
    marginRight: 8,
  },

  // Listado de entradas
  emptyText: {
    textAlign: "center",
    color: colors.placeholder,
    paddingVertical: 20,
  },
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

  // Métricas
  statsGrid: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  lastVisitBox: {
    marginBottom: 14,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.textMuted,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.primary,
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

  // Toast
  toast: {
    position: "absolute",
    top: 70,
    left: 16,
    right: 16,
    zIndex: 999,
    padding: 13,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    elevation: 6,
  },
  toastSuccess: {
    backgroundColor: colors.success,
  },
  toastError: {
    backgroundColor: colors.primary,
  },
  toastText: {
    color: colors.white,
    fontWeight: "600",
    fontSize: 13,
    flex: 1,
  },

  // Modales
  modalOverlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: "center",
    padding: 16,
  },
  modalContainer: {
    backgroundColor: colors.white,
    borderRadius: 20,
    height: "75%",
    overflow: "hidden",
  },
  modalContainerAuto: {
    height: "auto",
  },
  modalHeader: {
    backgroundColor: colors.primary,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  modalHeaderTitle: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
  modalBody: {
    padding: 16,
  },
  modalBodyFlex: {
    flex: 1,
    padding: 14,
  },
  modalActions: {
    flexDirection: "row",
    gap: 10,
  },

  // Modal de clientes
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

  // Modal de eliminación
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
