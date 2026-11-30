import { useCallback, useEffect, useRef, useState } from "react";

import {
  API_BASE_URL,
  ASISTENCIAS_INICIALES_MOCK,
  MINUTOS_ANTI_DUPLICADO,
  USE_MOCK_DATA,
} from "./data";
import { getNowTimeStr, getTodayStr, splitFecha } from "./fecha";
import { buscarEntradaReciente } from "./logic";
import type { Asistencia, Cliente, Toast, ToastType } from "./types";

const TOAST_DURATION_MS = 3500;

type RegistrarResponse = {
  success?: boolean;
  nombre?: string;
  message?: string;
};

/**
 * Datos compartidos entre las pestañas de asistencias.
 * El estado de cada pestaña (formulario, filtros, modales) vive en su propio
 * hook dentro de `components/`.
 */
export function useAsistencias() {
  const [asistencias, setAsistencias] = useState<Asistencia[]>(ASISTENCIAS_INICIALES_MOCK);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<Toast>({
    visible: false,
    message: "",
    type: "success",
  });

  const toastTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (toastTimeout.current) clearTimeout(toastTimeout.current);
    },
    [],
  );

  const showToast = useCallback((message: string, type: ToastType = "success") => {
    if (toastTimeout.current) clearTimeout(toastTimeout.current);

    setToast({ visible: true, message, type });
    toastTimeout.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, TOAST_DURATION_MS);
  }, []);

  /**
   * Registra una entrada validando el cliente y la ventana anti-duplicado.
   * Devuelve true si el registro se completó.
   */
  const registrarEntrada = useCallback(
    async (cliente: Cliente | null, hora: string): Promise<boolean> => {
      if (!cliente) {
        showToast("Debe seleccionar un cliente.", "error");
        return false;
      }

      const horaFinal = hora.trim() || getNowTimeStr();
      const fechaCompleta = `${getTodayStr()} ${horaFinal}`;

      if (USE_MOCK_DATA) {
        const reciente = buscarEntradaReciente(asistencias, cliente.cedula_cliente, fechaCompleta);

        if (reciente) {
          showToast(
            `${cliente.nombre} ya tiene una entrada a las ${
              splitFecha(reciente.fecha).hora
            } (últimos ${MINUTOS_ANTI_DUPLICADO} min).`,
            "error",
          );
          return false;
        }

        const nueva: Asistencia = {
          id_asistencia: Date.now(),
          cedula_cliente: cliente.cedula_cliente,
          nombre_cliente: cliente.nombre,
          fecha: fechaCompleta,
        };

        setAsistencias((prev) => [nueva, ...prev]);
        showToast(`Entrada registrada para ${nueva.nombre_cliente}`);
        return true;
      }

      // Conexión real a PHP (?action=registrar)
      try {
        setLoading(true);

        const formData = new FormData();
        formData.append("cedula", cliente.cedula_cliente);
        formData.append("hora", horaFinal);

        const res = await fetch(`${API_BASE_URL}?action=registrar`, {
          method: "POST",
          body: formData,
        });
        const data = (await res.json()) as RegistrarResponse;

        if (data.success) {
          showToast(`Entrada registrada para ${data.nombre ?? cliente.nombre}`);
          return true;
        }

        showToast(data.message || "No se pudo registrar", "error");
        return false;
      } catch {
        showToast("Error de conexión con el servidor PHP", "error");
        return false;
      } finally {
        setLoading(false);
      }
    },
    [asistencias, showToast],
  );

  const actualizarHora = useCallback((id: number, hora: string) => {
    setAsistencias((prev) =>
      prev.map((item) =>
        item.id_asistencia === id
          ? { ...item, fecha: `${splitFecha(item.fecha).dia} ${hora}` }
          : item,
      ),
    );
  }, []);

  const eliminarEntrada = useCallback((id: number) => {
    setAsistencias((prev) => prev.filter((item) => item.id_asistencia !== id));
  }, []);

  return {
    asistencias,
    loading,
    toast,
    showToast,
    registrarEntrada,
    actualizarHora,
    eliminarEntrada,
  };
}
