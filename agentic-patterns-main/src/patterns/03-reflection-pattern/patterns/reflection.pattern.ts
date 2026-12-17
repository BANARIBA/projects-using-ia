import { generateText, Output } from "ai";
import { createTracer } from "../../../helpers/create-tracer.js";
import { model } from "../../../helpers/selected-model.js";
import {
  auditBriefing,
  criticSchema,
  naiveVeredictSchema,
  printAudit,
  REQUIREMENTS,
  TASK,
  VILLAIN_DOSSIER,
} from "../mock/index.js";

// ---------------------------------------------------------------------------
// A) SIN REFLEXIÓN — una sola pasada
// ---------------------------------------------------------------------------
export async function withoutReflection() {
  console.log("\n═══ A) SIN REFLEXIÓN ═══\n".blue);
  const tracer = createTracer("sin-reflexión");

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

  const { text: draft } = await generateText({
    model: model,
    prompt: TASK,
    onStepEnd: tracer.onStepFinish,
  });

  // Autoevaluacion sin rubrica, sin criterios, sin nada
  const { output: veredict } = await generateText({
    model: model,
    prompt: `TEXTO: \n${draft}`,
    output: Output.object({
      schema: naiveVeredictSchema,
    }),
    onStepEnd: tracer.onStepFinish,
  });

  console.log(`Informe`.blue);
  console.log(
    `Veredicto del modelo: ${veredict.isGoodEnough ? "✅ Esta listo" : "❌ Necesita cambios"}`
      .blue,
  );
  console.log(veredict.comment);
  console.log("REALIDAD: (AUDITORIA PROGRAMADA)".blue);
  const score = printAudit(auditBriefing(draft));

  return { ...tracer.summary(), score }; // score
}

// ---------------------------------------------------------------------------
// C) REFLEXIÓN CON RÚBRICA — criterios explícitos e iteración
// ---------------------------------------------------------------------------
// TODO: Schema crítico
export async function reflectionWithRubric() {
  console.log("\n═══ C) REFLEXIÓN CON RÚBRICA ═══\n".blue);
  const tracer = createTracer("con-rúbrica-reflexión");

  let draft: string = "";
  let iterations: number = 0;
  const maxIterations: number = 3; // No deberia ser mayor a 3 en este caso

  const { text: firstDraft } = await generateText({
    model: model,
    prompt: TASK,
    onStepEnd: tracer.onStepFinish,
  });

  draft = firstDraft;

  while (iterations < maxIterations) {
    iterations++;
    console.log(
      `----------------- Iteracion: ${iterations} ------------------------`
        .blue,
    );
    const { output: critique } = await generateText({
      model: model,
      output: Output.object({
        schema: criticSchema,
      }),
      prompt: `
        REQUISITOS:
        ${REQUIREMENTS.map((r, i) => `${i + 1}. ${r}`).join('\n')}
        TEXTO A REVISAR:
        ${draft}
      `,
      instructions: `
        Eres un revisor estricto, verifica el texto uno por uno contra
        cada requisito de la lista, no asumas que algo esta cumplido:
        buscalo literalmente en el texto, es mejor marcar de mas que de menos.
      `,
      onStepEnd: tracer.onStepFinish,
    });

    if (critique.isComplete) {
      console.log('El revisor no encuentra faltantes');
      break;
    }

    console.log('Faltantes detectados:'.yellow);
    critique.missing.forEach(item => console.log(`-------> ${JSON.stringify(item)}`));

    // Reescribir en caso de problemas encontrados
    const { text: revised } = await generateText({
      model: model,
      instructions: `
        Reescribe el briefing corrigiendo unicamente los puntos senalados, 
        conserva loq ue ya funcionaba, respeta el limite de 120 palabras.
      `,
      prompt: `
        BRIEFING , ACTUAL:\n${draft}\n\n
        CORRIGE ESTOS PUNTOS:\n${critique.missing.map((m) => `----> ${JSON.stringify(m)}`).join('\n')}\n\n
        CONTEXTO:\n${VILLAIN_DOSSIER}
      `,
      onStepEnd: tracer.onStepFinish,
    });

    draft = revised;
  }

  
  console.log(`\nVersion final (tras ${iterations} iteraciones:)`.blue);
  console.log(draft.green);
  console.log(`\nAuditoria: `.blue);
  const score = printAudit(auditBriefing(draft));

  return { ...tracer.summary(), score, iterations }; // score e iteraciones
}

