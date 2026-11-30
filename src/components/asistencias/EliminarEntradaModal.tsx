import { Modal, Text, TouchableOpacity, View } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import type { Asistencia } from "@/types/asistencia";
import { splitFecha } from "@/utils/fecha";

import { colors, styles } from "./styles";

type EliminarEntradaModalProps = {
  visible: boolean;
  item: Asistencia | null;
  onCancel: () => void;
  onConfirm: () => void;
};

export function EliminarEntradaModal({
  visible,
  item,
  onCancel,
  onConfirm,
}: EliminarEntradaModalProps) {
  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onCancel}>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContainer, styles.modalContainerAuto]}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalHeaderTitle}>Confirmar Eliminación</Text>
            <TouchableOpacity onPress={onCancel}>
              <FontAwesome5 name="times" size={18} color={colors.white} />
            </TouchableOpacity>
          </View>

          <View style={styles.deleteBody}>
            <FontAwesome5
              name="exclamation-triangle"
              size={38}
              color={colors.danger}
              style={styles.deleteIcon}
            />
            <Text style={styles.deleteQuestion}>¿Está seguro de eliminar esta entrada?</Text>

            {item && (
              <View style={styles.deleteSummary}>
                <Text style={styles.deleteText}>
                  <Text style={styles.deleteTextStrong}>Hora:</Text> {splitFecha(item.fecha).hora}
                </Text>
                <Text style={styles.deleteText}>
                  <Text style={styles.deleteTextStrong}>Cédula:</Text> {item.cedula_cliente}
                </Text>
                <Text style={styles.deleteText}>
                  <Text style={styles.deleteTextStrong}>Cliente:</Text> {item.nombre_cliente}
                </Text>
              </View>
            )}

            <View style={[styles.modalActions, styles.deleteActions]}>
              <TouchableOpacity style={[styles.btnSecondary, styles.flexButton]} onPress={onCancel}>
                <Text style={styles.btnSecondaryText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.btnPrimary, styles.btnDanger, styles.flexButton]}
                onPress={onConfirm}
              >
                <Text style={styles.btnPrimaryText}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}
