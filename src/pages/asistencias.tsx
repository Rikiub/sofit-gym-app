import { View } from "react-native";

import { AsistenciaHeader } from "@/components/asistencias/AsistenciaHeader";
import { AsistenciaTabBar } from "@/components/asistencias/AsistenciaTabBar";
import { ClientePickerModal } from "@/components/asistencias/ClientePickerModal";
import { ControlTab } from "@/components/asistencias/ControlTab";
import { EditarHoraModal } from "@/components/asistencias/EditarHoraModal";
import { EliminarEntradaModal } from "@/components/asistencias/EliminarEntradaModal";
import { HistorialTab } from "@/components/asistencias/HistorialTab";
import { OcupacionTab } from "@/components/asistencias/OcupacionTab";
import { ToastMessage } from "@/components/asistencias/ToastMessage";
import { styles } from "@/components/asistencias/styles";
import { USE_MOCK_DATA } from "@/data/asistencias";
import { useAsistencias } from "@/hooks/useAsistencias";

export function AsistenciasScreen() {
  const {
    activeTab,
    setActiveTab,
    loading,
    toast,
    entradasHoy,
    searchHoy,
    setSearchHoy,
    selectedCliente,
    horaRegistro,
    handleHoraRegistroChange,
    handleRegistrarEntrada,
    modalClientesVisible,
    abrirModalClientes,
    cerrarModalClientes,
    searchClienteModal,
    setSearchClienteModal,
    clientesFiltrados,
    handleSeleccionarCliente,
    modalEditarVisible,
    editItem,
    handleEditHoraChange,
    cerrarModalEditar,
    handleGuardarEdicion,
    abrirModalEditar,
    modalEliminarVisible,
    deleteItem,
    cerrarModalEliminar,
    handleConfirmarEliminar,
    abrirModalEliminar,
    histTermino,
    setHistTermino,
    histInicio,
    setHistInicio,
    histFin,
    setHistFin,
    limpiarFiltrosHistorial,
    historialFiltrado,
    resumenStats,
    ocupacionFranjas,
  } = useAsistencias();

  return (
    <View style={styles.screen}>
      <AsistenciaHeader modoDemo={USE_MOCK_DATA} />

      <ToastMessage toast={toast} />

      <View style={{ flex: 1 }}>
        {activeTab === "control" && (
          <ControlTab
            selectedCliente={selectedCliente}
            horaRegistro={horaRegistro}
            loading={loading}
            searchHoy={searchHoy}
            entradasHoy={entradasHoy}
            onOpenClienteModal={abrirModalClientes}
            onChangeHora={handleHoraRegistroChange}
            onChangeSearchHoy={setSearchHoy}
            onRegistrar={handleRegistrarEntrada}
            onEditar={abrirModalEditar}
            onEliminar={abrirModalEliminar}
          />
        )}

        {activeTab === "historial" && (
          <HistorialTab
            resumen={resumenStats}
            historial={historialFiltrado}
            termino={histTermino}
            inicio={histInicio}
            fin={histFin}
            onChangeTermino={setHistTermino}
            onChangeInicio={setHistInicio}
            onChangeFin={setHistFin}
            onLimpiarFiltros={limpiarFiltrosHistorial}
          />
        )}

        {activeTab === "ocupacion" && (
          <OcupacionTab franjas={ocupacionFranjas} />
        )}
      </View>

      <AsistenciaTabBar activeTab={activeTab} onChange={setActiveTab} />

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
    </View>
  );
}
