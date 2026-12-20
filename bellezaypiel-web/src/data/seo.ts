export interface Miga {
  nombre: string;
  url?: string;
}

export function serializarJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/** Solo fechas de calendario exactas; nunca completar el mes editorial con un día. */
export function fechaExacta(fecha?: string): string | undefined {
  if (!fecha || !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return undefined;
  const date = new Date(`${fecha}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === fecha
    ? fecha
    : undefined;
}

export function formatearFecha(fecha: string): string {
  return new Intl.DateTimeFormat('es', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(`${fecha}T00:00:00Z`));
}
