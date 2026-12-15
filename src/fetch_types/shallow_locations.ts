export type ShallowLocations = {
    count: number;
    next?: string | undefined;
    previous?: string | undefined;
    results: Array<{name: string, url: string,}>;
};