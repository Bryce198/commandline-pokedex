import { Cache } from "./pokecache.js";
import { Location } from "./fetch_types/location_type.js";
import { Pokemon } from "./fetch_types/pokemon.js";
import { ShallowLocations } from "./fetch_types/shallow_locations.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    cache;

    constructor(interval: number) {
        this.cache = new Cache(interval);
    }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const url = pageURL? pageURL : `${PokeAPI.baseURL}/location-area/`;
        const cacheReturn = this.cache.get(url);
        
        if (cacheReturn !== undefined) {
            console.log("Cache hit:", url);
            return cacheReturn as ShallowLocations;
        }
        
        console.log("Fetching from network:", url);
        
        const response = await fetch(url, {
            method: "GET",
        });
        
        if (!response.ok) {
            throw new Error(`Request Failed: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        this.cache.add(url, data)
        
        return data as ShallowLocations;
        
    }

    async fetchLocation(locationName: string): Promise<Location> {
        const url = `${PokeAPI.baseURL}/location-area/${locationName}/`;
        const cacheReturn = this.cache.get(url);

        if (cacheReturn) {
            console.log("Cache hit:", url);
            return cacheReturn as Location;
        }

        console.log("Fetching from network:", url);
        
        const response = await fetch(url, {
            method: "GET",
        });
        
        if (!response.ok) {
            throw new Error(`Request Failed: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        this.cache.add(url, data);

        return data as Location;
    }

    async fetchPokemon(pokemonName: string): Promise<Pokemon> {
        const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}/`;
        const cacheReturn = this.cache.get(url);

        if (cacheReturn) {
            console.log("Cache hit:", url);
            return cacheReturn as Pokemon;
        }

        console.log("Fetching from network:", url);

        const response = await fetch(url, {
            method: "GET",
        });

        if (!response.ok) {
            throw new Error(`Request failed: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        this.cache.add(url, data);

        return data as Pokemon;
    }

    closeCache() {
        this.cache.stopReapLoop();
    }
};