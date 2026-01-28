import {twoSumII} from "./twoSumII.js";

describe('Two Sum II problem', () => {
    const input = [2, 7, 11, 15]
    const target = 9
    const expected = [1, 2]

    test('twoSumII debe devolver los índices 1-based correctos', () => {
        expect(twoSumII(input, target)).toEqual(expected)
    })
})
