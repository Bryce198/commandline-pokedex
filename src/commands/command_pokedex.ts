import { State } from "./state.js";

export async function listPokedex(state: State) {
    console.log('Your Pokedex:');
    for (const [k, v] of Object.entries(state.pokedex)) {
        console.log(` - ${v.name}`);
    }
}