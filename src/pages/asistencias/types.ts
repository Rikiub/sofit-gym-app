export type Cliente = {
  cedula_cliente: string;
  nombre: string;
  correo: string;
  telefono: string;
  fecha_fin: string;
};

export type Asistencia = {
  id_asistencia: number;
  cedula_cliente: string;
  nombre_cliente: string;
  /** Fecha y hora en formato "YYYY-MM-DD HH:MM:SS". */
  fecha: string;
};

export type AsistenciaTab = "control" | "historial" | "ocupacion";

export type ToastType = "success" | "error";

export type Toast = {
  visible: boolean;
  message: string;
  type: ToastType;
};

export type EditItem = {
  id: number | null;
  cedula: string;
  nombre: string;
  hora: string;
};

export type HistorialFiltro = {
  termino: string;
  inicio: string;
  fin: string;
};

export type ResumenAsistencias = {
  hoy: number;
  mes: number;
  total: number;
  ultima: string;
};

export type FranjaOcupacion = {
  nombre: string;
  inicio: string;
  fin: string;
  icon: string;
  total: number;
};
