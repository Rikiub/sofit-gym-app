import { MINUTOS_ANTI_DUPLICADO } from "@/data/asistencias";
import type {
  Asistencia,
  Cliente,
  FranjaOcupacion,
  HistorialFiltro,
  ResumenAsistencias,
} from "@/types/asistencia";
import { getTodayStr, splitFecha, toTimestamp } from "@/utils/fecha";

/** Entradas de hoy, más recientes primero, filtradas por hora, cédula o nombre. */
export function filtrarEntradasHoy(
  asistencias: Asistencia[],
  termino: string,
  hoy: string = getTodayStr(),
): Asistencia[] {
  const entradas = asistencias
    .filter((a) => a.fecha.startsWith(hoy))
    .sort((a, b) => b.fecha.localeCompare(a.fecha));

  if (!termino.trim()) return entradas;

  const q = termino.toLowerCase();
  return entradas.filter(
    (item) =>
      item.cedula_cliente.toLowerCase().includes(q) ||
      item.nombre_cliente.toLowerCase().includes(q) ||
      splitFecha(item.fecha).hora.includes(q),
  );
}

/** Clientes activos filtrados por cédula, nombre, correo o teléfono. */
export function filtrarClientes(clientes: Cliente[], termino: string): Cliente[] {
  if (!termino.trim()) return clientes;

  const q = termino.toLowerCase();
  return clientes.filter(
    (c) =>
      c.cedula_cliente.includes(q) ||
      c.nombre.toLowerCase().includes(q) ||
      c.correo.toLowerCase().includes(q) ||
      c.telefono.includes(q),
  );
}

/** Busca una entrada del mismo cliente dentro de la ventana anti-duplicado. */
export function buscarEntradaReciente(
  asistencias: Asistencia[],
  cedula: string,
  fecha: string,
  minutos: number = MINUTOS_ANTI_DUPLICADO,
): Asistencia | undefined {
  const ahoraMs = toTimestamp(fecha);
  return asistencias.find((a) => {
    if (a.cedula_cliente !== cedula) return false;
    const diffMin = Math.abs(ahoraMs - toTimestamp(a.fecha)) / 60000;
    return diffMin <= minutos;
  });
}

/** Historial filtrado por cliente y rango de fechas (YYYY-MM-DD). */
export function filtrarHistorial(
  asistencias: Asistencia[],
  { termino, inicio, fin }: HistorialFiltro,
): Asistencia[] {
  return asistencias
    .filter((a) => {
      const { dia } = splitFecha(a.fecha);

      if (termino.trim()) {
        const q = termino.toLowerCase();
        const coincide =
          a.cedula_cliente.toLowerCase().includes(q) || a.nombre_cliente.toLowerCase().includes(q);
        if (!coincide) return false;
      }

      if (inicio && dia < inicio) return false;
      if (fin && dia > fin) return false;
      return true;
    })
    .sort((a, b) => b.fecha.localeCompare(a.fecha));
}

export function calcularResumen(historial: Asistencia[]): ResumenAsistencias {
  const hoy = getTodayStr();
  const mesActual = hoy.slice(0, 7); // YYYY-MM

  return {
    hoy: historial.filter((a) => a.fecha.startsWith(hoy)).length,
    mes: historial.filter((a) => a.fecha.startsWith(mesActual)).length,
    total: historial.length,
    ultima: historial.length > 0 ? historial[0].fecha : "—",
  };
}

/** Ocupación de hoy por franjas horarias. */
export function calcularOcupacion(
  asistencias: Asistencia[],
  franjas: Omit<FranjaOcupacion, "total">[],
  hoy: string = getTodayStr(),
): FranjaOcupacion[] {
  const deHoy = asistencias.filter((a) => a.fecha.startsWith(hoy));

  return franjas.map((franja) => {
    const total = deHoy.filter((a) => {
      const { hora } = splitFecha(a.fecha);
      return hora >= franja.inicio && hora < franja.fin;
    }).length;

    return { ...franja, total };
  });
}
