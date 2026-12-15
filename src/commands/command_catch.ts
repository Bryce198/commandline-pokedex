import { State } from "./state.js";

export async function catchPokemon(state: State, ...pokemonNames: string[]): Promise<void> {
    const pokemon = await state.pokeapi.fetchPokemon(pokemonNames[0]);

    console.log(`Throwing a Pokeball at ${pokemon.name}...`);

    const chance = Math.random();
    let caught = false;

    if (chance >= 0.55) {
        console.log(`${pokemon.name} was caught!`);
        caught = true;
    }
    else {
        console.log(`${pokemon.name} escaped!`);
    }

    if (caught) {
        state.pokedex[pokemon.name] = pokemon;
    }
}