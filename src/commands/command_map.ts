import { State } from "./state.js";

export async function map(state: State) {
    const locations = await state.pokeapi.fetchLocations(state.nextLocationsURL);
    
    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;
    
    for (const page of locations.results) {
        console.log(`${page.name}`);
    }
}

export async function mapb(state: State) {
    const locations = await state.pokeapi.fetchLocations(state.prevLocationsURL);

    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;

    for (const page of locations.results) {
        console.log(`${page.name}`);
    }
}