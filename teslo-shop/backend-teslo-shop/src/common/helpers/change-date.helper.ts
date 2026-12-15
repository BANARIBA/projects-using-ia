export class DateHelper {
  private static readonly HONDURAS_OFFSET_HOURS = -6;
  private static readonly TIMEZONE = 'America/Tegucigalpa';

  /**
   * Devuelve un objeto Date desplazado a la hora de Honduras (UTC-6).
   * Útil si tu columna en Postgres es `timestamp` (sin zona horaria)
   * y quieres que se guarde literalmente "2026-12-15 13:40:46".
   */
  static nowHondurasDate(): Date {
    const now = new Date();
    const offsetMs = this.HONDURAS_OFFSET_HOURS * 60 * 60 * 1000;
    return new Date(now.getTime() + offsetMs);
  }

  /**
   * Devuelve la fecha actual de Honduras en formato ISO con offset explícito.
   * Ejemplo: "2026-12-15T13:40:46-06:00"
   */
  static nowHondurasISO(date: Date = new Date()): string {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: this.TIMEZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).formatToParts(date);

    const get = (type: string) => parts.find((p) => p.type === type)?.value;
    return `${get('year')}-${get('month')}-${get('day')}T${get('hour')}:${get('minute')}:${get('second')}-06:00`;
  }

  /**
   * Formatea cualquier Date a texto legible en hora de Honduras.
   * Ejemplo: "2026-12-15 13:40:46"
   */
  static formatHonduras(date: Date | string): string {
    const d = typeof date === 'string' ? new Date(date) : date;
    return this.nowHondurasISO(d).replace('T', ' ').replace('-06:00', '');
  }
}
