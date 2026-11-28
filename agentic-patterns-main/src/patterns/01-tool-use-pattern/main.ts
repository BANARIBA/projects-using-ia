import { withoutToolUsePattern, withToolUsePattern } from "./pattern/tool-use.pattern.js";

export async function toolUseMain() {
    // const taskWithoutToolUsePattern = await withoutToolUsePattern();
    const taskWithToolUsePattern = await withToolUsePattern();
    console.log('\n ====> Comparativa <==== ');
    console.table({
        // 'Sin en patron tool use': taskWithoutToolUsePattern,
        'Con el patron tool use': taskWithToolUsePattern,
    });
}