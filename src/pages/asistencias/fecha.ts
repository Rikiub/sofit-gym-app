export const getTodayStr = (): string => new Date().toISOString().slice(0, 10);

export const getNowTimeStr = (): string => new Date().toTimeString().slice(0, 8);

/** Separa una fecha "YYYY-MM-DD HH:MM:SS" en sus dos partes. */
export function splitFecha(fecha: string): { dia: string; hora: string } {
  const [dia = "", hora = ""] = fecha.split(" ");
  return { dia, hora };
}

export function toTimestamp(fecha: string): number {
  return new Date(fecha.replace(" ", "T")).getTime();
}
