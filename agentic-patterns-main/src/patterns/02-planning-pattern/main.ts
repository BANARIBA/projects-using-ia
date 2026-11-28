import { withoutPlanning, withPlanningPattern } from "./pattern/planning.pattern.js";

export async function planningMain() {
    // const a = await withoutPlanning();
    const b = await withPlanningPattern();

    console.log('\n═══ COMPARATIVA ═══\n'.blue);
    console.table({
        // 'Sin planificación': a,
        'Con planificación': b,
    });

    console.log(
        '\n  Planificar cuesta más llamadas y más tokens.\n' +
        '  Lo que compra es que las restricciones sobrevivan hasta el final.\n' +
        '  Si no hay restricciones que perder, no compra nada.\n',
    );
}