import { commandExit } from "./command_exit.js";
import { printHelp } from "./command_help.js";
import { map } from "./command_map.js";
import { CLICommand } from "./state.js";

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
            description: "Prints the map the the screen.",
            callback: map,
        },
    };
}