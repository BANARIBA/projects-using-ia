import { naiveReflection, reflectionWithRubric, withoutReflection } from "./patterns/reflection.pattern.js";

export async function reflectionMain() {
  // const a = await withoutReflection();
  // const b = await naiveReflection();
  const c = await reflectionWithRubric();

  console.log("\n═══ COMPARATIVA ═══\n".blue);
  console.table({
    //"Sin reflexión": a,
    //'Reflexión ingenua': b,
    'Reflexión con rúbrica': c,
  });

  console.log(
    "\n  La reflexión ingenua cuesta tokens extra y casi no mejora nada:\n" +
      "  el modelo se aprueba a sí mismo.\n\n" +
      "  Reflexionar no sirve por reflexionar. Sirve cuando hay criterios\n" +
      "  concretos contra los que comparar.\n\n" +
      "  Y aun así, el revisor sigue siendo el mismo modelo que escribió.\n" +
      "  Separar los roles en dos agentes es el patrón Evaluator-Optimizer.\n",
  );
}
