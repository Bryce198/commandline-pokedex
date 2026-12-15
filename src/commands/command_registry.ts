import { commandExit } from "./command_exit.js";
import { printHelp } from "./command_help.js";
import { map, mapb } from "./command_map.js";
import { CLICommand } from "./state.js";
import { explore } from "./command_explore.js";
import { catchPokemon } from "./command_catch.js";
import { inspectPokedex } from "./command_inspect.js";
import { listPokedex } from "./command_pokedex.js";

export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exit the Pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays the help message",
            callback: printHelp,
        },
        map: {
            name: "map",
            description: "Prints a list of locations to the screen.",
            callback: map,
        },
        mapb: {
            name: "mapb",
            description: "Prints a the previous list of locations to the screen.",
            callback: mapb,
        },
        explore: {
            name: "explore",
            description: "Prints a list of pokemon that can be found in an area.",
            callback: explore,
        },
        catch: {
            name: "catch",
            description: "Allows you to catch a pokemon from the explore list.",
            callback: catchPokemon,
        },
        inspect: {
            name: "inspect",
            description: "Prints details about the pokemon entered.",
            callback: inspectPokedex,
        },
        pokedex: {
            name: "pokedex",
            description: "Prints all of the pokemon caught and registered in your pokedex.",
            callback: listPokedex,
        }
    };
}