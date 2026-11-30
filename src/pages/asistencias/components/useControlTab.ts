import { useCallback, useEffect, useMemo, useState } from "react";

import { CLIENTES_MOCK } from "../data";
import { getNowTimeStr } from "../fecha";
import { filtrarClientes, filtrarEntradasHoy } from "../logic";
import type { Asistencia, Cliente, EditItem, ToastType } from "../types";

const EDIT_ITEM_INICIAL: EditItem = {
  id: null,
  cedula: "",
  nombre: "",
  hora: "",
};

export type ControlTabProps = {
  asistencias: Asistencia[];
  loading: boolean;
  registrarEntrada: (cliente: Cliente | null, hora: string) => Promise<boolean>;
  actualizarHora: (id: number, hora: string) => void;
  eliminarEntrada: (id: number) => void;
  showToast: (message: string, type?: ToastType) => void;
};

/** Estado y acciones de la pestaña "Control": formulario, búsqueda y modales. */
export function useControlTab({
  asistencias,
  loading,
  registrarEntrada,
  actualizarHora,
  eliminarEntrada,
  showToast,
}: ControlTabProps) {
  const [selectedCliente, setSelectedCliente] = useState<Cliente | null>(null);
  const [horaRegistro, setHoraRegistro] = useState(getNowTimeStr);
  const [horaEditada, setHoraEditada] = useState(false);
  const [searchHoy, setSearchHoy] = useState("");

  // Modal de clientes
  const [modalClientesVisible, setModalClientesVisible] = useState(false);
  const [searchClienteModal, setSearchClienteModal] = useState("");

  // Modal de edición
  const [modalEditarVisible, setModalEditarVisible] = useState(false);
  const [editItem, setEditItem] = useState<EditItem>(EDIT_ITEM_INICIAL);

  // Modal de eliminación
  const [modalEliminarVisible, setModalEliminarVisible] = useState(false);
  const [deleteItem, setDeleteItem] = useState<Asistencia | null>(null);

  // Reloj automático mientras el usuario no edite la hora manualmente.
  useEffect(() => {
    if (horaEditada) return;

    const interval = setInterval(() => {
      setHoraRegistro(getNowTimeStr());
    }, 1000);

    return () => clearInterval(interval);
  }, [horaEditada]);

  const entradasHoy = useMemo(
    () => filtrarEntradasHoy(asistencias, searchHoy),
    [asistencias, searchHoy],
  );

  const clientesFiltrados = useMemo(
    () => filtrarClientes(CLIENTES_MOCK, searchClienteModal),
    [searchClienteModal],
  );

  const handleHoraRegistroChange = useCallback((value: string) => {
    setHoraEditada(true);
    setHoraRegistro(value);
  }, []);

  const handleRegistrarEntrada = useCallback(async () => {
    const registrada = await registrarEntrada(selectedCliente, horaRegistro);
    if (!registrada) return;

    setSelectedCliente(null);
    setHoraEditada(false);
  }, [horaRegistro, registrarEntrada, selectedCliente]);

  const abrirModalClientes = useCallback(() => {
    setModalClientesVisible(true);
  }, []);

  const cerrarModalClientes = useCallback(() => {
    setModalClientesVisible(false);
  }, []);

  const handleSeleccionarCliente = useCallback((cliente: Cliente) => {
    setSelectedCliente(cliente);
    setModalClientesVisible(false);
    setSearchClienteModal("");
  }, []);

  const abrirModalEditar = useCallback((item: Asistencia) => {
    setEditItem({
      id: item.id_asistencia,
      cedula: item.cedula_cliente,
      nombre: item.nombre_cliente,
      hora: item.fecha.split(" ")[1] ?? "",
    });
    setModalEditarVisible(true);
  }, []);

  const cerrarModalEditar = useCallback(() => {
    setModalEditarVisible(false);
  }, []);

  const handleEditHoraChange = useCallback((hora: string) => {
    setEditItem((prev) => ({ ...prev, hora }));
  }, []);

  const handleGuardarEdicion = useCallback(() => {
    if (editItem.id === null || !editItem.hora.trim()) {
      showToast("Ingrese una hora válida (HH:MM:SS)", "error");
      return;
    }

    actualizarHora(editItem.id, editItem.hora.trim());
    setModalEditarVisible(false);
    showToast("Hora de entrada actualizada");
  }, [actualizarHora, editItem, showToast]);

  const abrirModalEliminar = useCallback((item: Asistencia) => {
    setDeleteItem(item);
    setModalEliminarVisible(true);
  }, []);

  const cerrarModalEliminar = useCallback(() => {
    setModalEliminarVisible(false);
  }, []);

  const handleConfirmarEliminar = useCallback(() => {
    if (!deleteItem) return;

    eliminarEntrada(deleteItem.id_asistencia);
    setModalEliminarVisible(false);
    setDeleteItem(null);
    showToast("Entrada eliminada correctamente");
  }, [deleteItem, eliminarEntrada, showToast]);

  return {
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
  };
}
