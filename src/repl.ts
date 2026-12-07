

export function cleanInput(input: string): string[] {
    let lowered = input.trim().toLowerCase();
    let newList = lowered.split(" ");
    return newList;
}

