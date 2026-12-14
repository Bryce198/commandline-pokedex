import { describe, expect, test } from "vitest";
import { Cache } from "./pokecache.js";

describe.each([
    {
        input: {
            key: "Hello",
            value: "World",
        },
        expected: "World", 
    },
    {
        input: {
            key: "What",
            value: undefined,
        },
        expected: undefined,
    },
    {
        input: {
            key: "Bryce",
            value: 50,
        },
        expected: 50,
    },
    {
        input: {
            key: "Object",
            value: {
                name: "Bryce",
                age: 26,
                coolness: 100,
            },
        },
        expected: {
            name: "Bryce",
            age: 26,
            coolness: 100,
        },
    },
    {
        input: {
            key: "lastTest",
            value: [4, 500, 6, 9, 300],
        },
        expected: [4, 500, 6, 9, 300],
    },
])("Cache Test", ({input, expected}) => {
    test(`Expected: ${expected}`, () => {
        const cache = new Cache(5000);

        cache.add(input.key, input.value);

        expect(cache.get(input.key)).toStrictEqual(expected);
    });
});