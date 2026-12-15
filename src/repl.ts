import { State } from "./commands/state.js";


export function cleanInput(input: string): string[] {
    let lowered = input.trim().toLowerCase();
    let newList = lowered.split(" ");
    return newList;
}

export async function startREPL(state: State) {
    state.readline.prompt();
    
    state.readline.on("line", async (input: string) => {
        let parsedInput = cleanInput(input);
        if (parsedInput.length === 0) {
            console.log("Enter a command.");
            state.readline.prompt();
            return;
        }
        
        const command = state.commands[parsedInput[0]];
        const location = parsedInput[1];

        if (command) {
            try {
                await command.callback(state, location); 
            } catch (err) {
                console.log(err);
            }
        } else {
            console.log("Unknown command");
        }
        state.readline.prompt();
    })
}