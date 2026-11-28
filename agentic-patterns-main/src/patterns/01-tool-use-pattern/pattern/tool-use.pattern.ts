import { generateText, stepCountIs } from "ai";
import { createTracer, model } from "../../../helpers/index.js";
import { calculateTotals, findCourses } from "../tools/index.js";

const QUESTION: string = `
    ¿Cuanto costarian juntos el curso de Typescript y el de Docker?,
    Con un 20% de descuento? Dame tambien las horas totales.
`;

/* Sin el patron, el modelo de IA posiblemente falle o no lo haga por falta de contexto */
export async function withoutToolUsePattern(): Promise<{
    steps: number;
    totalTokens: number;
}> {
    const tracer = createTracer("Sin el patron tool use")
    const { text } = await generateText({
        model: model,
        prompt: QUESTION,
        onStepEnd: tracer.onStepFinish,
    });
    console.log('\nRespuesta: ', text.green);
    console.log('\nVerificar los numeros contra el catalogo de cursos');
    return tracer.summary();
}


/*
    Implementando el patron tool use -> el tool/tools herramientas son lo que ocupamos para implementar el patron
    asi que vamos generando las herramientas una por una
    1. Busqueda de cursos: en esto es un sql a la base de datos pero aqui trabajaremos con mock data
    2. Totalizacion: en esto tambien es un sql a la base de datos pero aqui trabajaremos con mock data
*/
export async function withToolUsePattern(): Promise<{
    steps: number;
    totalTokens: number;
}> {
    const tracer = createTracer("Con el patron tool use")
    const { text } = await generateText({
        model: model,
        prompt: QUESTION,
        tools: {
            findCourses: findCourses,
            calculateTotals: calculateTotals,
        },
        instructions: `
            Eres un asistente del catalogo de cursos de DevTalles.
            No inventes precios, duraciones ni nombres de cursos.
            Consultalos siempre con las herramientas disponibles.
        `,
        stopWhen: stepCountIs(6),
        onStepEnd: tracer.onStepFinish,
    });
    console.log('\nRespuesta: ', text.green);
    console.log('\nVerificar los numeros contra el catalogo de cursos');
    return tracer.summary();
}