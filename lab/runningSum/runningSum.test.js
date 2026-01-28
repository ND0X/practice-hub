import {runningSum} from "./runningSum.js";

describe('Running Sum problem', () => {
    const input = [1,2,3,4]
    const expected = [1,3,6,10]

    test('Valid Anagram debe retornar si las palabras son anagramas', () => {
        expect(runningSum(input)).toEqual(expected)
    })
})
