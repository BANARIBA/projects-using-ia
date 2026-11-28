import { tool } from "ai";
import { z } from "zod";
import { Course, COURSE_CATALOG } from "../mock/products.mock-data.js";

export const calculateTotals = tool({
    description: `
        Calcula el precio total de una lista de cursos aplicandoun descuento porcentual,
        Utilizala siempre para cualquier operacion aritmetica: no calcules mentalmente.
    `,
    inputSchema: z.object({
        ids: z.array(z.string()).describe('Codigo del curso o id del curso ej: ["ts-01", "dkr-0523"]'),
        discountPercentage: z.number().min(0).max(100).default(0),
    }),
    execute: async ({ ids, discountPercentage }) => {
        const foundCourses: Course[] = COURSE_CATALOG.filter((course) => ids.includes(course.id));
        const notFound: string[] = ids.filter((id) => !COURSE_CATALOG.some((course) => course.id === id));
        const subtotal: number = foundCourses.reduce((acc, course) => acc + course.priceUSD, 0);
        const discount: number = subtotal * (discountPercentage / 100);

        return {
            subtotal: Number(subtotal.toFixed(2)),
            discount: Number(discount.toFixed(2)),
            total: Number((subtotal - discount).toFixed(2)),
            notFound: notFound,
        };
    },
});