import {
  ActivityIndicator,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import type { Asistencia, Cliente } from "@/types/asistencia";
import { splitFecha } from "@/utils/fecha";

import { SectionCard } from "./SectionCard";
import { colors, styles } from "./styles";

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
      <SectionCard icon="plus-circle" title="Registrar nueva entrada">
        <Text style={styles.label}>CLIENTE (MEMBRESÍA ACTIVA)</Text>
        <TouchableOpacity style={styles.selectButton} onPress={onOpenClienteModal}>
          <Text style={selectedCliente ? styles.selectTextActive : styles.selectTextPlaceholder}>
            {selectedCliente ? selectedCliente.nombre : "Seleccione cliente..."}
          </Text>
          <FontAwesome5 name="chevron-right" size={14} color={colors.textMuted} />
        </TouchableOpacity>

        <View style={styles.rowInputs}>
          <View style={styles.rowInputItem}>
            <Text style={styles.label}>CÉDULA</Text>
            <TextInput
              style={[styles.input, styles.inputReadonly]}
              value={selectedCliente?.cedula_cliente ?? ""}
              placeholder="Auto"
              editable={false}
            />
          </View>
          <View style={styles.rowInputItem}>
            <Text style={styles.label}>HORA (ACTUAL)</Text>
            <TextInput
              style={styles.input}
              value={horaRegistro}
              onChangeText={onChangeHora}
              placeholder="HH:MM:SS"
            />
          </View>
        </View>

        <TouchableOpacity style={styles.btnPrimary} onPress={onRegistrar} disabled={loading}>
          {loading ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <>
              <FontAwesome5 name="save" size={15} color={colors.white} />
              <Text style={styles.btnPrimaryText}>Registrar Entrada</Text>
            </>
          )}
        </TouchableOpacity>
      </SectionCard>

      <SectionCard icon="list" title={`Entradas de hoy (${entradasHoy.length})`}>
        <View style={styles.searchRow}>
          <FontAwesome5 name="search" size={14} color={colors.gray} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar por hora, cédula o nombre..."
            value={searchHoy}
            onChangeText={onChangeSearchHoy}
          />
          {searchHoy !== "" && (
            <TouchableOpacity onPress={() => onChangeSearchHoy("")}>
              <FontAwesome5 name="times-circle" size={16} color={colors.placeholder} />
            </TouchableOpacity>
          )}
        </View>

        {entradasHoy.length === 0 ? (
          <Text style={styles.emptyText}>No hay entradas registradas hoy.</Text>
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
      </SectionCard>
    </ScrollView>
  );
}
