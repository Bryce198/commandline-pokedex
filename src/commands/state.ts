import { createInterface, type Interface } from "readline";
import { getCommands } from "./command_registry.js";

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State) => void;
};

export type State = {
    readline: Interface;
    commands: Record<string, CLICommand>;
}

export function initState(): State {
    const rl = createInterface(
        process.stdin,
        process.stdout,
    );
    const state: State = {
        readline: rl,
        commands: getCommands(),
    }
    return state;
}