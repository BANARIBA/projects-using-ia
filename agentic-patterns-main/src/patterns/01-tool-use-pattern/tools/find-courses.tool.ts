import { tool } from "ai";
import { Course, COURSE_CATALOG } from "../mock/products.mock-data.js";
import { z } from "zod";

export const findCourses = tool({
    description: `
        Buscar cursos en el catalogo de cursos de DevTalles, por texto, por titulo o por nivel.
        Utilizala siempre antes de responder, cuaqluier pregunta sobre cursos, precios, cantidad de alumnos.
    `,
    inputSchema: z.object({
        text: z.string().optional().describe('Texto a buscar en el titulo del curso.'),
        level: z.enum(['basic', 'intermediate', 'advanced']).optional(),
    }),
    execute: async ({ text, level }) => {
        // AQUI ES DONDE DIGO QUE ES MOCK DATA, ESTO CAMBIAR A FUTURO O HACER UNA PRUEBA CON DATA PROVENIENTE DE LA BASE DE DATOS
        const filteresCourses: Course[] = COURSE_CATALOG.filter((course) => {
            const matchesText = !text || course.title.toLowerCase().includes(text.toLocaleLowerCase());
            const matchesLevel = !level || course.level;
            return matchesText && matchesLevel;
        });

        return {
            found: filteresCourses.length,
            courses: filteresCourses,
        }
    },
});