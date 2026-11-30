import { useCallback, useState } from "react";

import { PERFIL_MOCK } from "./data";
import type { Perfil, PerfilFormValues } from "./types";

/**
 * Datos del perfil y guardado. Por ahora vive en memoria (no hay backend ni
 * almacenamiento local); al conectar la API solo cambia `guardarPerfil`.
 */
export function usePerfil() {
  const [perfil, setPerfil] = useState<Perfil>(PERFIL_MOCK);

  const guardarPerfil = useCallback((valores: PerfilFormValues) => {
    const normalizado: Perfil = {
      cedula: valores.cedula,
      nombre: valores.nombre.trim(),
      correo: valores.correo.trim().toLowerCase(),
      celular: valores.celular.trim(),
      direccion: valores.direccion.trim(),
    };

    setPerfil(normalizado);
    return normalizado;
  }, []);

  return { perfil, guardarPerfil };
}
