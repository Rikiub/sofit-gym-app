import { View } from "react-native";

import { Toast } from "@/components/ui/Toast";

import { AsistenciaHeader } from "./components/AsistenciaHeader";
import { AsistenciaTabBar } from "./components/AsistenciaTabBar";
import { ClientePickerModal } from "./components/ClientePickerModal";
import { ControlTab } from "./components/ControlTab";
import { EditarHoraModal } from "./components/EditarHoraModal";
import { EliminarEntradaModal } from "./components/EliminarEntradaModal";
import { HistorialTab } from "./components/HistorialTab";
import { OcupacionTab } from "./components/OcupacionTab";
import { USE_MOCK_DATA } from "./data";
import { styles } from "./styles";
import { useAsistencias } from "./useAsistencias";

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

      <Toast {...toast} />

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

        {activeTab === "ocupacion" && <OcupacionTab franjas={ocupacionFranjas} />}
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
