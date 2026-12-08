import { commandExit } from "./command_exit.js";
import { printHelp } from "./command_help.js";
import { CLICommand } from "./command.js";

export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exit the Pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Prints the help message",
            callback: printHelp,
        },
    };
}