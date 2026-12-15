/**
 * PATRÓN: Reflexión - Reflection
 * ------------------------------
 * El modelo evalúa su propia salida y la refina.
 *
 * La trampa del patrón: un modelo que se auto-evalúa SIN criterios
 * tiende a aprobarse. Este laboratorio lo demuestra en tres rondas:
 *
 *   A) Sin reflexión         → una sola pasada
 *   B) Reflexión ingenua     → "¿está bien?" → casi siempre dice que sí
 *   C) Reflexión con rúbrica → criterios explícitos → mejora real
 *
 * El juez programático del final es la pieza clave: dice la verdad
 * aunque el modelo se haya dado el visto bueno a sí mismo.
 */

export const VILLAIN_DOSSIER = [
  "EXPEDIENTE: Mirror Master",
  "  Nombre real: Evan McCulloch",
  "  Poder: viaja por la dimensión espejo; puede extraer a otros de sus celdas",
  "  Debilidad: los espejos requieren superficie reflectante intacta",
  "  Última ubicación: distrito industrial, almacén 7",
  "  Cómplices conocidos: Killgrave",
  "  Recompensa: 250.000 USD",
].join("\n");

/**
 * Seis requisitos, todos verificables sin criterio subjetivo.
 * Que sean comprobables por código es lo que hace honesto al lab:
 * no dependemos de que el modelo diga si mejoró.
 */
export const REQUIREMENTS = [
  "Menciona el nombre real del villano",
  "Indica una contramedida concreta basada en su debilidad",
  "Especifica la última ubicación conocida",
  "Nombra a sus cómplices",
  "Incluye el monto exacto de la recompensa",
  'Termina con una línea que empiece por "RIESGO:"',
];

export const TASK =
  "Redacta un briefing operativo para el equipo de captura, de máximo " +
  "120 palabras.\n\n" +
  "REQUISITOS OBLIGATORIOS:\n" +
  REQUIREMENTS.map((requirement, i) => `  ${i + 1}. ${requirement}`).join(
    "\n",
  ) +
  "\n\n" +
  VILLAIN_DOSSIER;

// ---------------------------------------------------------------------------
// EL JUEZ PROGRAMÁTICO — la fuente de verdad del laboratorio
// ---------------------------------------------------------------------------

export type Check = { label: string; passed: boolean };

/**
 * Verificación determinista. No usa el modelo: por eso no se deja engañar
 * cuando el modelo afirma que su propio texto "cumple todo".
 */
export function auditBriefing(text: string): Check[] {
  const lower = text.toLowerCase();

  return [
    { label: "Nombre real", passed: lower.includes("mcculloch") },
    {
      label: "Contramedida",
      passed: /espejo|reflectante|superficie/.test(lower),
    },
    {
      label: "Ubicación",
      passed: /almac[eé]n\s*7|distrito industrial/.test(lower),
    },
    { label: "Cómplices", passed: lower.includes("killgrave") },
    { label: "Recompensa", passed: /250[.,]?000/.test(text) },
    { label: "Línea RIESGO:", passed: /^RIESGO:/m.test(text) },
    { label: "≤ 120 palabras", passed: text.trim().split(/\s+/).length <= 120 },
  ];
}

export function printAudit(checks: Check[]) {
  const passed = checks.filter((check) => check.passed).length;

  for (const check of checks) {
    const mark = check.passed ? "✓".green : "✗".red;
    console.log(`     ${mark} ${check.label}`);
  }
  console.log(`     → ${passed}/${checks.length} requisitos cumplidos`.blue);

  return passed;
}
