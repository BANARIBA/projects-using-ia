import './helpers/string-colors.js';
import { getMessageFromModel } from './actions/get-message-model.js';
import { toolUseMain } from './patterns/01-tool-use-pattern/main.js';
import { planningMain } from './patterns/02-planning-pattern/main.js';
import { reflectionMain } from './patterns/03-reflection-pattern/main.js';

console.clear();

// 00 - Testear el funcionamiento inicial
// await getMessageFromModel();

// 01 - Patron tool use: crea una o varias herramientas y das dicha informacion al modelo
// await toolUseMain();

// 02 - Patron planning: es por pasos a modo resumen y usa esos pasos y los da al modelo para resolver el problema
// TODO: veo que este patron es algo caro, no es malo pero hay que pensar cuando conviene por que consume tokens a lo loco
// await planningMain();

// 03 - Patron reflection: 
await reflectionMain();