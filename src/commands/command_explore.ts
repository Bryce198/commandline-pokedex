import { State } from "./state.js";
import {stdin as input, stdout as output} from "node:process";

export async function explore(state: State, ...locationNames: string[]) {
    const location = await state.pokeapi.fetchLocation(locationNames[0]);
    
    console.log(`Exploring ${locationNames[0]}...`);
    
    for (const pokemon of location.pokemon_encounters) {
        console.log(` - ${pokemon.pokemon.name}`);
    }
}