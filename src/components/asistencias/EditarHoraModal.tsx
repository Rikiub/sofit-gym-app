import { View } from "react-native";

import { AppModal } from "@/components/ui/AppModal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { EditItem } from "@/types/asistencia";

import { styles } from "./styles";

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
    <AppModal visible={visible} title="Editar Hora de Entrada" onClose={onCancel} autoHeight>
      <Input label="CÉDULA" value={item.cedula} readOnly containerStyle={styles.spacedInput} />
      <Input label="CLIENTE" value={item.nombre} readOnly containerStyle={styles.spacedInput} />
      <Input
        label="HORA (HH:MM:SS)"
        value={item.hora}
        onChangeText={onChangeHora}
        containerStyle={styles.spacedInput}
      />

      <View style={styles.modalActions}>
        <Button label="Cancelar" variant="secondary" onPress={onCancel} style={styles.flexButton} />
        <Button label="Guardar" onPress={onSave} style={styles.flexButton} />
      </View>
    </AppModal>
  );
}
