import './helpers/string-colors.js';
import { toolUseMain } from './patterns/01-tool-use-pattern/main.js';
import { planningMain } from './patterns/02-planning-pattern/main.js';

console.clear();

// Testear el funcionamiento inicial
// await getMessageFromModel();

// Patron tool use
// await toolUseMain();

// Patron planning: 
// TODO: veo que este patron es algo caro, no es malo pero hay que pensar cuando conviene por que consume tokens a lo loco
await planningMain();
