import { FlatList, Text, TouchableOpacity, View } from "react-native";

import { AppModal } from "@/components/ui/AppModal";
import { Input } from "@/components/ui/Input";
import type { Cliente } from "@/types/asistencia";

import { styles } from "./styles";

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
    <AppModal
      visible={visible}
      title="Buscar Cliente Activo"
      onClose={onClose}
      animationType="slide"
      bodyStyle={styles.modalBodyFlex}
    >
      <Input
        placeholder="Cédula, nombre, correo o teléfono..."
        value={search}
        onChangeText={onChangeSearch}
        containerStyle={styles.spacedInput}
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
    </AppModal>
  );
}
