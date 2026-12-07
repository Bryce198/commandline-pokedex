import { createInterface } from "readline";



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
    rl.on("line", (input) => {
        let parsedInput = cleanInput(input);
        if (!parsedInput) {
            rl.prompt();
        } else {
            console.log(`Your command was: ${parsedInput[0]}`);
            rl.prompt();
        }
    })
}