import { State } from "./state.js";

export async function printHelp(state: State) {
    let commands = state.commands;
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n");
    
    for (const x of Object.values(commands)) {
        console.log(`${x.name}: ${x.description}`);
    }
}