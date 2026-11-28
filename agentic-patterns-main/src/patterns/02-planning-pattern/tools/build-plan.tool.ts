import { generateText, Output } from "ai";
import { createTracer } from "../../../helpers/create-tracer.js";
import type { LanguageModelV4 } from '@ai-sdk/provider';
import { z } from "zod";

const planSchema = z.object({
    steps: z.array(z.object({
        goal: z.string().describe('Que resuelve este paso en una frase'),
        reason: z.string().describe('Por que es necesario? y por que va en esta posicion?')
    })).min(2).max(15).describe('Pasos ordenados, CADA paso resuelve UNA sola cosa')
});

export async function buildPlan(tracer: ReturnType<typeof createTracer>, mission: string, model: LanguageModelV4) {
    const {
        output,
    } = await generateText({
        model: model,
        output: Output.object({
            schema: planSchema,
        }),
        prompt: mission,
        instructions: `
            Eres un estratega.
            No resuelvas el operativo todavia,
            Responde en español.
            Solo descomponlo en pasos ordenados, donde cada paso dependa del resultado anterior.
        `,
        onStepEnd: tracer.onStepFinish,
    });
    return output.steps;
}