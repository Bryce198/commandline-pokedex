import { Cache } from "./pokecache.js";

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
        }

        console.log("Fetching from network:", url);
        
        const response = await fetch(url, {
            method: "GET",
        });
        
        if (!response.ok) {
            throw new Error(`Request Failed: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        return data as Location;
    }

    closeCache() {
        this.cache.stopReapLoop();
    }
};

export type ShallowLocations = {
    count: number;
    next?: string | undefined;
    previous?: string | undefined;
    results: Array<{name: string, url: string,}>;
};

export type Location = {
    id: number;
    name: string;
    game_index: number;
    encounter_method_rates: Array<
        {
            encounter_method: {
                name: string;
                url: string;
            };
            version_details: Array<
                {
                    rate: number;
                    version: {
                        name: string;
                        url: string;
                    };
                }
            >;
        }
    >;
    location: {
        name: string;
        url: string;
    };
    names: Array<
        {
            name: string;
            language: {
                name: string;
                url: string;
            };
        }
    >;
    pokemon_encounters: Array<
        {
            pokemon: {
                name: string;
                url: string;
            };
            version_details: Array<
                {
                    version: {
                        name: string;
                        url: string;
                    };
                    max_chance: number;
                    encounter_details: Array<
                        {
                            min_level: number;
                            max_level: number;
                            chance: number;
                            method: {
                                name: string;
                                url: string;
                            };
                            condition_values: Array<
                                {
                                    name: string;
                                    url: string;
                                }
                            >;
                            pokemon_details?: {
                                min_perfect_ivs?: number;
                                always_shiny: boolean;
                                never_shiny: boolean;
                                is_alpha: boolean;
                            };
                        }
                    >;
                }
            >;
        }
    >;
};