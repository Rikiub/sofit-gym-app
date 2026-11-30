import { FlatList, Modal, Text, TextInput, TouchableOpacity, View } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import type { Cliente } from "@/types/asistencia";

import { colors, styles } from "./styles";

type ClientePickerModalProps = {
  visible: boolean;
  clientes: Cliente[];
  search: string;
  onChangeSearch: (termino: string) => void;
  onSelect: (cliente: Cliente) => void;
  onClose: () => void;
};

export function ClientePickerModal({
  visible,
  clientes,
  search,
  onChangeSearch,
  onSelect,
  onClose,
}: ClientePickerModalProps) {
  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalHeaderTitle}>Buscar Cliente Activo</Text>
            <TouchableOpacity onPress={onClose}>
              <FontAwesome5 name="times" size={18} color={colors.white} />
            </TouchableOpacity>
          </View>

          <View style={styles.modalBodyFlex}>
            <TextInput
              style={[styles.input, styles.inputMargin]}
              placeholder="Cédula, nombre, correo o teléfono..."
              value={search}
              onChangeText={onChangeSearch}
            />
            <FlatList
              data={clientes}
              keyExtractor={(item) => item.cedula_cliente}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.clientItem} onPress={() => onSelect(item)}>
                  <View>
                    <Text style={styles.entryName}>{item.nombre}</Text>
                    <Text style={styles.entrySub}>
                      CI: {item.cedula_cliente} • Tel: {item.telefono}
                    </Text>
                    <Text style={styles.vencimientoText}>Vence: {item.fecha_fin}</Text>
                  </View>
                  <View style={styles.btnSelectBadge}>
                    <Text style={styles.btnSelectBadgeText}>Elegir</Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}
