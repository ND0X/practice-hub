import {validPalindrome} from "./validPalindrome.js";

describe('Valid Palindrome problem', () => {
    const input = 'listen'
    const expected = true

    test('Valid Palindrome debe retornar si las palabras son palindromes', () => {
        expect(validPalindrome(input)).toEqual(expected)
    })
})
