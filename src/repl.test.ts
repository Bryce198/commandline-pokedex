import { cleanInput } from "./repl.js";
import { describe, expect, test } from "vitest";

describe.each([
  {
    input: "  hello world  ",
    expected: ["hello", "world"],
  },
  {
    input: " Hello World",
    expected: ["hello", "world"],
  },
  {
    input: "No Way",
    expected: ["no", "way"],
  },
  {
    input: " Fly Guy    ",
    expected: ["fly", "guy"]
  },
  {
    input: "         JUST Saying  ",
    expected: ["just", "saying"]
  }
  // TODO: more test cases here
])(`cleanInput($input)`, ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    // TODO: call cleanInput with the input here
    let actual = cleanInput(input);

    expect(actual).toEqual(expected);
  });
});