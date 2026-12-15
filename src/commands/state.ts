import { createInterface, type Interface } from "readline";
import { getCommands } from "./command_registry.js";
import { PokeAPI } from "../pokeapi.js";

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
    readline: Interface;
    commands: Record<string, CLICommand>;
    pokeapi: PokeAPI;
    nextLocationsURL?: string | undefined;
    prevLocationsURL?: string | undefined;
}

export function initState(): State {
    const rl = createInterface(
        process.stdin,
        process.stdout,
    );
    
    const pokeApi: PokeAPI = new PokeAPI(300_000);

    const state: State = {
        readline: rl,
        commands: getCommands(),
        pokeapi: pokeApi,
        nextLocationsURL: undefined,
        prevLocationsURL: undefined,
    };
    return state;
}