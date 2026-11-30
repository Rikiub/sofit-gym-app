import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Input } from "@/components/ui/Input";
import { SearchInput } from "@/components/ui/SearchInput";
import { SelectField } from "@/components/ui/SelectField";
import { colors } from "@/theme/colors";
import type { Asistencia, Cliente } from "@/types/asistencia";
import { splitFecha } from "@/utils/fecha";

import { styles } from "./styles";

type ControlTabProps = {
  selectedCliente: Cliente | null;
  horaRegistro: string;
  loading: boolean;
  searchHoy: string;
  entradasHoy: Asistencia[];
  onOpenClienteModal: () => void;
  onChangeHora: (hora: string) => void;
  onChangeSearchHoy: (termino: string) => void;
  onRegistrar: () => void;
  onEditar: (item: Asistencia) => void;
  onEliminar: (item: Asistencia) => void;
};

export function ControlTab({
  selectedCliente,
  horaRegistro,
  loading,
  searchHoy,
  entradasHoy,
  onOpenClienteModal,
  onChangeHora,
  onChangeSearchHoy,
  onRegistrar,
  onEditar,
  onEliminar,
}: ControlTabProps) {
  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <Card icon="plus-circle" title="Registrar nueva entrada">
        <SelectField
          label="CLIENTE (MEMBRESÍA ACTIVA)"
          value={selectedCliente?.nombre ?? null}
          placeholder="Seleccione cliente..."
          onPress={onOpenClienteModal}
        />

        <View style={styles.rowInputs}>
          <Input
            label="CÉDULA"
            value={selectedCliente?.cedula_cliente ?? ""}
            placeholder="Auto"
            readOnly
            containerStyle={styles.rowInputItem}
          />
          <Input
            label="HORA (ACTUAL)"
            value={horaRegistro}
            onChangeText={onChangeHora}
            placeholder="HH:MM:SS"
            containerStyle={styles.rowInputItem}
          />
        </View>

        <Button
          label="Registrar Entrada"
          icon="save"
          onPress={onRegistrar}
          loading={loading}
          style={styles.spacedButton}
        />
      </Card>

      <Card icon="list" title={`Entradas de hoy (${entradasHoy.length})`}>
        <SearchInput
          value={searchHoy}
          onChangeText={onChangeSearchHoy}
          placeholder="Buscar por hora, cédula o nombre..."
        />

        {entradasHoy.length === 0 ? (
          <EmptyState message="No hay entradas registradas hoy." />
        ) : (
          entradasHoy.map((item) => (
            <View key={item.id_asistencia} style={styles.entryRow}>
              <View style={styles.entryInfo}>
                <Text style={styles.entryName}>{item.nombre_cliente}</Text>
                <Text style={styles.entrySub}>
                  CI: {item.cedula_cliente} •{" "}
                  <Text style={styles.entryTime}>{splitFecha(item.fecha).hora}</Text>
                </Text>
              </View>
              <View style={styles.actionGroup}>
                <TouchableOpacity style={styles.btnEdit} onPress={() => onEditar(item)}>
                  <FontAwesome5 name="edit" size={13} color={colors.text} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.btnDelete} onPress={() => onEliminar(item)}>
                  <FontAwesome5 name="trash-alt" size={13} color={colors.white} />
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </Card>
    </ScrollView>
  );
}
