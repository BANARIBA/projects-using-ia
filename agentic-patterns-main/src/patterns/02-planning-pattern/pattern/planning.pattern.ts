import { SCENARIO_AS_TEXT } from "../mock/data.mock.js";
import { generateText } from "ai";
import { createTracer, model } from "../../../helpers/index.js";
import { buildPlan } from "../tools/build-plan.tool.js";

// ---------------------------------------------------------------------------
// EL PROBLEMA
// ---------------------------------------------------------------------------

/**
 * El enunciado cruza cuatro restricciones:
 *   1. Cada villano solo cae ante una especialidad concreta.
 *   2. Cada héroe tiene un límite de horas.
 *   3. Cada operación consume 2 horas del héroe asignado.
 *   4. Mirror Master DEBE ir primero, o el resto se vuelve a escapar.
 *
 * Resolver esto "de un tirón" casi siempre rompe alguna.
 */
const MISSION =
    'Se han fugado 7 villanos de la prisión de máxima seguridad. ' +
    'Diseña el operativo para recapturarlos a todos.\n\n' +
    'REGLAS:\n' +
    '  - Cada operación consume 2 horas del héroe asignado.\n' +
    '  - Los héroes pueden operar en paralelo; las horas son presupuesto individual.\n' +
    '  - Un héroe solo puede neutralizar villanos de su especialidad.\n' +
    '  - Ningún héroe puede exceder sus horas disponibles.\n' +
    '  - Atiende a los villanos por prioridad, donde 1 es el más urgente.\n' +
    '  - Si algún villano puede liberar a los demás, debe caer antes que nadie.\n' +
    '  - Si el operativo no es viable con los recursos disponibles, dilo.\n\n' +
    SCENARIO_AS_TEXT;


// ---------------------------------------------------------------------------
// A) SIN PLANIFICACIÓN — una sola llamada, todo de golpe
// ---------------------------------------------------------------------------
export async function withoutPlanning() {
    console.log('\n═══ A) SIN PLANIFICACIÓN ═══\n'.blue);

    const tracer = createTracer('Sin patron planning');

    const { text } = await generateText({
        model: model,
        prompt: MISSION,
        onStepEnd: tracer.onStepFinish,
    });

    console.log(`\nRespuesta: ${text.green}`);
    console.log(
        (
            '\n  ⚠️  Verifica: ¿va Mirror Master primero?' +
            '\n      ¿cada héroe contrarresta de verdad el poder asignado?' +
            '\n      ¿son atrapados en orden de amenaza?' +
            '\n      ¿alguien supera sus horas disponibles?'
        ).yellow,
    );
    
    return tracer.summary();
}


// ---------------------------------------------------------------------------
// B) CON PLANIFICACIÓN — primero el plan, luego la ejecución
// ---------------------------------------------------------------------------
export async function withPlanningPattern () {
    console.log('\n═══ B) CON EL PATRON PLANIFICACIÓN ═══\n'.blue);
    const tracer = createTracer('Con patron planning');

    // Fase 1: Planificacion y construir el plan
    const steps  = await buildPlan(tracer, MISSION, model);
    // console.log(steps);

    // Fase 2: Ejecutar paso por paso
    const findinds: string[] = [];
    for (const [index, step] of steps.entries()) {
        console.log(`\n ---> Ejecutando paso ${index + 1}: ${step.goal}`.blue);
        const { text } = await generateText({
            model: model,
            instructions: 'Resuelve unicamente el paso indicado, no te adelantes a los siguientes pasos ni des el operativo final.',
            prompt: `
                Mision original: ${MISSION}\n\n
                
                (${findinds.length ? `Resuelto hasta ahora: ${findinds.join('\n----\n')}\n\n` : ''})

                Paso actual: ${step.goal}                 
            `,
            onStepEnd: tracer.onStepFinish,
        });
        findinds.push(`[${step.goal}]\n ${text.trim()}`);
    }
    // console.log(findinds);

    // Fase 3: Sintetizar e integrar los pasos anteriores
    const { text: finalPlan } = await generateText({
        model: model,
        instructions: `
            Integra los resultados parciales en un operativo final.
            se concreto: Orden de intervencion y de prioridades.
        `,
        prompt: `
            Mision actual: ${MISSION}\n\n
            Resultados Parciales:\n ${findinds.join('\n-\n')},
        `,
        onStepEnd: tracer.onStepFinish,
    });

    console.log('\n\nOperativo final: ', finalPlan.red);

    return tracer.summary();
}


