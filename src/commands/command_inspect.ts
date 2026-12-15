import { State } from "./state.js";


export async function inspectPokedex(state: State, ...pokemonName: string[]) {
    let pokemon = state.pokedex[pokemonName[0]];
    if (pokemon) {
        console.log(`Name: ${pokemon.name}`);
        console.log(`Height: ${pokemon.height}`);
        console.log(`Weight: ${pokemon.weight}`);
        console.log("Stats:");
        for (const stat of pokemon.stats) {
            console.log(` -${stat.stat.name}: ${stat.base_stat}`);
        }
        console.log("Types:");
        for (const type of pokemon.types) {
            console.log(` - ${type.type.name}`);
        }

    } else {
        console.log("you have not caught that pokemon");
    }
}