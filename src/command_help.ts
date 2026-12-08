import { getCommands } from "./command_registry.js";

export function printHelp() {
    let commands = getCommands();
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n");
    
    for (const x of Object.values(commands)) {
        console.log(`${x.name}: ${x.description}`);
    }
}