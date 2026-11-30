import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
  API_BASE_URL,
  ASISTENCIAS_INICIALES_MOCK,
  CLIENTES_MOCK,
  FRANJAS_HORARIAS,
  MINUTOS_ANTI_DUPLICADO,
  USE_MOCK_DATA,
} from "@/data/asistencias";
import type {
  Asistencia,
  AsistenciaTab,
  Cliente,
  EditItem,
  Toast,
  ToastType,
} from "@/types/asistencia";
import {
  buscarEntradaReciente,
  calcularOcupacion,
  calcularResumen,
  filtrarClientes,
  filtrarEntradasHoy,
  filtrarHistorial,
} from "@/utils/asistencias";
import { getNowTimeStr, getTodayStr, splitFecha } from "@/utils/fecha";

const TOAST_DURATION_MS = 3500;

const EDIT_ITEM_INICIAL: EditItem = { id: null, cedula: "", nombre: "", hora: "" };

type RegistrarResponse = {
  success?: boolean;
  nombre?: string;
  message?: string;
};

/**
 * Estado y lógica de negocio de la pantalla de asistencias
 * (control de entradas, historial y ocupación por franjas).
 */
export function useAsistencias() {
  const [activeTab, setActiveTab] = useState<AsistenciaTab>("control");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<Toast>({
    visible: false,
    message: "",
    type: "success",
  });

  const [asistencias, setAsistencias] = useState<Asistencia[]>(ASISTENCIAS_INICIALES_MOCK);

  // Formulario de registro
  const [selectedCliente, setSelectedCliente] = useState<Cliente | null>(null);
  const [horaRegistro, setHoraRegistro] = useState(getNowTimeStr);
  const [horaEditada, setHoraEditada] = useState(false);

  // Búsqueda en "Entradas de hoy"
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

  // Filtros de historial
  const [histTermino, setHistTermino] = useState("");
  const [histInicio, setHistInicio] = useState("");
  const [histFin, setHistFin] = useState("");

  const toastTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (toastTimeout.current) clearTimeout(toastTimeout.current);
    },
    [],
  );

  // Reloj automático en el campo Hora mientras el usuario no lo edite manualmente.
  useEffect(() => {
    if (horaEditada) return;

    const interval = setInterval(() => {
      setHoraRegistro(getNowTimeStr());
    }, 1000);

    return () => clearInterval(interval);
  }, [horaEditada]);

  const showToast = useCallback((message: string, type: ToastType = "success") => {
    if (toastTimeout.current) clearTimeout(toastTimeout.current);

    setToast({ visible: true, message, type });
    toastTimeout.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, TOAST_DURATION_MS);
  }, []);

  const handleHoraRegistroChange = useCallback((value: string) => {
    setHoraEditada(true);
    setHoraRegistro(value);
  }, []);

  const entradasHoy = useMemo(
    () => filtrarEntradasHoy(asistencias, searchHoy),
    [asistencias, searchHoy],
  );

  const clientesFiltrados = useMemo(
    () => filtrarClientes(CLIENTES_MOCK, searchClienteModal),
    [searchClienteModal],
  );

  const historialFiltrado = useMemo(
    () =>
      filtrarHistorial(asistencias, {
        termino: histTermino,
        inicio: histInicio,
        fin: histFin,
      }),
    [asistencias, histTermino, histInicio, histFin],
  );

  const resumenStats = useMemo(() => calcularResumen(historialFiltrado), [historialFiltrado]);

  const ocupacionFranjas = useMemo(
    () => calcularOcupacion(asistencias, FRANJAS_HORARIAS),
    [asistencias],
  );

  const limpiarFiltrosHistorial = useCallback(() => {
    setHistTermino("");
    setHistInicio("");
    setHistFin("");
  }, []);

  const handleRegistrarEntrada = useCallback(async () => {
    if (!selectedCliente) {
      showToast("Debe seleccionar un cliente.", "error");
      return;
    }

    const horaFinal = horaRegistro.trim() || getNowTimeStr();
    const fechaCompleta = `${getTodayStr()} ${horaFinal}`;

    if (USE_MOCK_DATA) {
      const reciente = buscarEntradaReciente(
        asistencias,
        selectedCliente.cedula_cliente,
        fechaCompleta,
      );

      if (reciente) {
        showToast(
          `${selectedCliente.nombre} ya tiene una entrada a las ${
            splitFecha(reciente.fecha).hora
          } (últimos ${MINUTOS_ANTI_DUPLICADO} min).`,
          "error",
        );
        return;
      }

      const nueva: Asistencia = {
        id_asistencia: Date.now(),
        cedula_cliente: selectedCliente.cedula_cliente,
        nombre_cliente: selectedCliente.nombre,
        fecha: fechaCompleta,
      };

      setAsistencias((prev) => [nueva, ...prev]);
      setSelectedCliente(null);
      setHoraEditada(false);
      showToast(`Entrada registrada para ${nueva.nombre_cliente}`, "success");
      return;
    }

    // Conexión real a PHP (?action=registrar)
    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("cedula", selectedCliente.cedula_cliente);
      formData.append("hora", horaFinal);

      const res = await fetch(`${API_BASE_URL}?action=registrar`, {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as RegistrarResponse;

      if (data.success) {
        showToast(`Entrada registrada para ${data.nombre ?? selectedCliente.nombre}`, "success");
        setSelectedCliente(null);
        setHoraEditada(false);
      } else {
        showToast(data.message || "No se pudo registrar", "error");
      }
    } catch {
      showToast("Error de conexión con el servidor PHP", "error");
    } finally {
      setLoading(false);
    }
  }, [asistencias, horaRegistro, selectedCliente, showToast]);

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
      hora: splitFecha(item.fecha).hora,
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

    setAsistencias((prev) =>
      prev.map((item) => {
        if (item.id_asistencia !== editItem.id) return item;
        return {
          ...item,
          fecha: `${splitFecha(item.fecha).dia} ${editItem.hora.trim()}`,
        };
      }),
    );

    setModalEditarVisible(false);
    showToast("Hora de entrada actualizada", "success");
  }, [editItem, showToast]);

  const abrirModalEliminar = useCallback((item: Asistencia) => {
    setDeleteItem(item);
    setModalEliminarVisible(true);
  }, []);

  const cerrarModalEliminar = useCallback(() => {
    setModalEliminarVisible(false);
  }, []);

  const handleConfirmarEliminar = useCallback(() => {
    if (!deleteItem) return;

    setAsistencias((prev) =>
      prev.filter((item) => item.id_asistencia !== deleteItem.id_asistencia),
    );
    setModalEliminarVisible(false);
    setDeleteItem(null);
    showToast("Entrada eliminada correctamente", "success");
  }, [deleteItem, showToast]);

  return {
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
  };
}
