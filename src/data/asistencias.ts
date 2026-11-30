import type { Asistencia, Cliente, FranjaOcupacion } from "@/types/asistencia";
import { getTodayStr } from "@/utils/fecha";

// ============================================================================
// CONFIGURACIÓN DE API (Conecta con tu Controlador PHP)
// ============================================================================
export const USE_MOCK_DATA = true; // Cambia a false cuando conectes tu servidor PHP
export const API_BASE_URL = "http://192.168.1.100/sofit_gym/asistencia";

export const MINUTOS_ANTI_DUPLICADO = 30;

// Datos iniciales de prueba (simulan tablas: persona, cliente, membresia, asistencia_gimnasio)
export const CLIENTES_MOCK: Cliente[] = [
  {
    cedula_cliente: "28456123",
    nombre: "Carlos Mendoza",
    correo: "carlos@mail.com",
    telefono: "0414-1234567",
    fecha_fin: "2026-12-30",
  },
  {
    cedula_cliente: "30112987",
    nombre: "María Fernanda Pérez",
    correo: "mafer@mail.com",
    telefono: "0424-9876543",
    fecha_fin: "2026-12-15",
  },
  {
    cedula_cliente: "26987456",
    nombre: "José Gregorio Silva",
    correo: "joseg@mail.com",
    telefono: "0412-5554433",
    fecha_fin: "2027-01-10",
  },
  {
    cedula_cliente: "31200450",
    nombre: "Ana Sofía Rojas",
    correo: "anasofia@mail.com",
    telefono: "0416-3332211",
    fecha_fin: "2026-12-20",
  },
  {
    cedula_cliente: "25443210",
    nombre: "Luis Alejandro Gómez",
    correo: "luisg@mail.com",
    telefono: "0414-7778899",
    fecha_fin: "2026-12-05",
  },
];

export const ASISTENCIAS_INICIALES_MOCK: Asistencia[] = [
  {
    id_asistencia: 101,
    cedula_cliente: "28456123",
    nombre_cliente: "Carlos Mendoza",
    fecha: `${getTodayStr()} 07:15:20`,
  },
  {
    id_asistencia: 102,
    cedula_cliente: "30112987",
    nombre_cliente: "María Fernanda Pérez",
    fecha: `${getTodayStr()} 08:40:05`,
  },
  {
    id_asistencia: 103,
    cedula_cliente: "26987456",
    nombre_cliente: "José Gregorio Silva",
    fecha: `${getTodayStr()} 16:10:00`,
  },
  {
    id_asistencia: 98,
    cedula_cliente: "31200450",
    nombre_cliente: "Ana Sofía Rojas",
    fecha: "2026-11-28 18:05:12",
  },
  {
    id_asistencia: 97,
    cedula_cliente: "28456123",
    nombre_cliente: "Carlos Mendoza",
    fecha: "2026-11-27 07:30:00",
  },
];

export const FRANJAS_HORARIAS: Omit<FranjaOcupacion, "total">[] = [
  {
    nombre: "Mañana (6am - 12pm)",
    inicio: "06:00:00",
    fin: "12:00:00",
    icon: "sun",
  },
  {
    nombre: "Tarde (12pm - 3pm)",
    inicio: "12:00:00",
    fin: "15:00:00",
    icon: "cloud-sun",
  },
  {
    nombre: "Media Tarde (3pm - 6pm)",
    inicio: "15:00:00",
    fin: "18:00:00",
    icon: "dumbbell",
  },
  {
    nombre: "Noche (6pm - 10pm)",
    inicio: "18:00:00",
    fin: "22:00:00",
    icon: "moon",
  },
];
