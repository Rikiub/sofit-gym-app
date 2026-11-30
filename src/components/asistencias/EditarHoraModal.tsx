import { Modal, Text, TextInput, TouchableOpacity, View } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import type { EditItem } from "@/types/asistencia";

import { colors, styles } from "./styles";

type EditarHoraModalProps = {
  visible: boolean;
  item: EditItem;
  onChangeHora: (hora: string) => void;
  onCancel: () => void;
  onSave: () => void;
};

export function EditarHoraModal({
  visible,
  item,
  onChangeHora,
  onCancel,
  onSave,
}: EditarHoraModalProps) {
  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onCancel}>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContainer, styles.modalContainerAuto]}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalHeaderTitle}>Editar Hora de Entrada</Text>
            <TouchableOpacity onPress={onCancel}>
              <FontAwesome5 name="times" size={18} color={colors.white} />
            </TouchableOpacity>
          </View>

          <View style={styles.modalBody}>
            <Text style={styles.label}>CÉDULA</Text>
            <TextInput
              style={[styles.input, styles.inputReadonly, styles.inputMargin]}
              value={item.cedula}
              editable={false}
            />

            <Text style={styles.label}>CLIENTE</Text>
            <TextInput
              style={[styles.input, styles.inputReadonly, styles.inputMargin]}
              value={item.nombre}
              editable={false}
            />

            <Text style={styles.label}>HORA (HH:MM:SS)</Text>
            <TextInput
              style={[styles.input, styles.inputMargin]}
              value={item.hora}
              onChangeText={onChangeHora}
            />

            <View style={styles.modalActions}>
              <TouchableOpacity style={[styles.btnSecondary, styles.flexButton]} onPress={onCancel}>
                <Text style={styles.btnSecondaryText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.btnPrimary, styles.flexButton]} onPress={onSave}>
                <Text style={styles.btnPrimaryText}>Guardar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}
