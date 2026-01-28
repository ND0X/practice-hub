import {intersectionOfArrays} from "./intersectionOfArrays.js";

describe('Intersection of Arrays problem', () => {
    const nums1 = [4,9,5]
    const nums2 = [9,4,9,8,4]
    const expected = [4, 9]

    test('Valid Anagram debe retornar si las palabras son anagramas', () => {
        expect(intersectionOfArrays(nums1, nums2).sort()).toEqual(expected.sort())
    })
})
