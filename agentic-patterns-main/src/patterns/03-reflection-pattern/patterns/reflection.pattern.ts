import { generateText } from "ai";
import { createTracer } from "../../../helpers/create-tracer.js";
import { model } from "../../../helpers/selected-model.js";
import { auditBriefing, printAudit, TASK } from '../mock/index.js';


// ---------------------------------------------------------------------------
// A) SIN REFLEXIÓN — una sola pasada
// ---------------------------------------------------------------------------
export async function withoutReflection() {
  console.log("\n═══ A) SIN REFLEXIÓN ═══\n".blue);
  const tracer = createTracer("sin-reflexión");

  // TODO:
  const { text } = await generateText({
    model: model,
    prompt: TASK,
    onStepEnd: tracer.onStepFinish,
  });

  console.log(text.green);
  console.log(`\n Auditoria \n`);
  const score = printAudit(auditBriefing(text));

  return { ...tracer.summary(), score }; // score
}

// ---------------------------------------------------------------------------
// B) REFLEXIÓN INGENUA — el modelo se pregunta "¿está bien?"
// ---------------------------------------------------------------------------
// TODO: Schema
export async function naiveReflection() {
  console.log("\n═══ B) REFLEXIÓN INGENUA (sin criterios) ═══\n".blue);
  const tracer = createTracer("naive-reflection");

  // TODO:

  return { ...tracer.summary() }; // score
}

// ---------------------------------------------------------------------------
// C) REFLEXIÓN CON RÚBRICA — criterios explícitos e iteración
// ---------------------------------------------------------------------------
// TODO: Schema crítico
export async function reflectionWithRubric() {
  console.log("\n═══ C) REFLEXIÓN CON RÚBRICA ═══\n".blue);
  const tracer = createTracer("con-rúbrica-reflexión");

  // TODO:

  return { ...tracer.summary() }; // score e iteraciones
}
