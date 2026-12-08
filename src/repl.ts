import { createInterface } from "readline";
import { getCommands } from "./command_registry.js";



export function cleanInput(input: string): string[] {
    let lowered = input.trim().toLowerCase();
    let newList = lowered.split(" ");
    return newList;
}

export function startREPL() {
   const rl = createInterface(
        process.stdin,
        process.stdout,
    )
    rl.prompt();
    
    rl.on("line", (input: string) => {
        let parsedInput = cleanInput(input);
        if (parsedInput.length === 0) {
            console.log("Enter a command.");
            return;
        }
        const commands = getCommands()[parsedInput[0]];
        if (commands) {
            try {
                commands.callback(getCommands());
            } catch (err) {
                console.log(err);
            }
            rl.prompt();
        } else {
            console.log("Unknown command");
            rl.prompt();
        }
    })
}