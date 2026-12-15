import { initState } from "./commands/state.js";
import { startREPL } from "./repl.js"

async function main() {
    const state = initState();
    try {
        await startREPL(state);
    } catch (err) {
        console.log("Request was not successful:", err);
        return;
    }
}

main();