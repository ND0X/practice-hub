import {validAnagram} from "./validAnagram.js";

describe('Valid Anagram problem', () => {
    const s = 'listen'
    const t = 'silent'
    const expected = true

    test('Valid Anagram debe retornar si las palabras son anagramas', () => {
        expect(validAnagram(s, t)).toEqual(expected)
    })
})
