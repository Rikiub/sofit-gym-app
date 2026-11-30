import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Input } from "@/components/ui/Input";
import { SearchInput } from "@/components/ui/SearchInput";
import { SelectField } from "@/components/ui/SelectField";
import { colors } from "@/theme/colors";
import { splitFecha } from "../fecha";
import { styles } from "../styles";

import { ClientePickerModal } from "./ClientePickerModal";
import { EditarHoraModal } from "./EditarHoraModal";
import { EliminarEntradaModal } from "./EliminarEntradaModal";
import { useControlTab, type ControlTabProps } from "./useControlTab";

export function ControlTab(props: ControlTabProps) {
  const {
    loading,
    selectedCliente,
    horaRegistro,
    searchHoy,
    setSearchHoy,
    entradasHoy,
    modalClientesVisible,
    searchClienteModal,
    setSearchClienteModal,
    clientesFiltrados,
    abrirModalClientes,
    cerrarModalClientes,
    handleSeleccionarCliente,
    modalEditarVisible,
    editItem,
    abrirModalEditar,
    cerrarModalEditar,
    handleEditHoraChange,
    handleGuardarEdicion,
    modalEliminarVisible,
    deleteItem,
    abrirModalEliminar,
    cerrarModalEliminar,
    handleConfirmarEliminar,
    handleHoraRegistroChange,
    handleRegistrarEntrada,
  } = useControlTab(props);

  return (
    <>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Card icon="plus-circle" title="Registrar nueva entrada">
          <SelectField
            label="CLIENTE (MEMBRESÍA ACTIVA)"
            value={selectedCliente?.nombre ?? null}
            placeholder="Seleccione cliente..."
            onPress={abrirModalClientes}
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
              onChangeText={handleHoraRegistroChange}
              placeholder="HH:MM:SS"
              containerStyle={styles.rowInputItem}
            />
          </View>

          <Button
            label="Registrar Entrada"
            icon="save"
            onPress={handleRegistrarEntrada}
            loading={loading}
            style={styles.spacedButton}
          />
        </Card>

        <Card icon="list" title={`Entradas de hoy (${entradasHoy.length})`}>
          <SearchInput
            value={searchHoy}
            onChangeText={setSearchHoy}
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
                  <TouchableOpacity style={styles.btnEdit} onPress={() => abrirModalEditar(item)}>
                    <FontAwesome5 name="edit" size={13} color={colors.text} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.btnDelete}
                    onPress={() => abrirModalEliminar(item)}
                  >
                    <FontAwesome5 name="trash-alt" size={13} color={colors.white} />
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </Card>
      </ScrollView>

      <ClientePickerModal
        visible={modalClientesVisible}
        clientes={clientesFiltrados}
        search={searchClienteModal}
        onChangeSearch={setSearchClienteModal}
        onSelect={handleSeleccionarCliente}
        onClose={cerrarModalClientes}
      />

      <EditarHoraModal
        visible={modalEditarVisible}
        item={editItem}
        onChangeHora={handleEditHoraChange}
        onCancel={cerrarModalEditar}
        onSave={handleGuardarEdicion}
      />

      <EliminarEntradaModal
        visible={modalEliminarVisible}
        item={deleteItem}
        onCancel={cerrarModalEliminar}
        onConfirm={handleConfirmarEliminar}
      />
    </>
  );
}
