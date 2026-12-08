import { getCommands } from "./commands/command_registry.js";
import { State, initState } from "./commands/state.js";


export function cleanInput(input: string): string[] {
    let lowered = input.trim().toLowerCase();
    let newList = lowered.split(" ");
    return newList;
}

export function startREPL(state: State) {
    state.readline.prompt();
    
    state.readline.on("line", (input: string) => {
        let parsedInput = cleanInput(input);
        if (parsedInput.length === 0) {
            console.log("Enter a command.");
            state.readline.prompt();
            return;
        }
        const command = state.commands[parsedInput[0]];
        if (command) {
            try {
                command.callback(state);
                
            } catch (err) {
                console.log(err);
            }
            state.readline.prompt();
        } else {
            console.log("Unknown command");
            state.readline.prompt();
        }
    })
}