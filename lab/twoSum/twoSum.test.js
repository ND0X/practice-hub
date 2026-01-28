import { twoSumMap } from './twoSumMap.js'

describe('Two Sum problem', () => {
    const input = [2, 7, 11, 15]
    const target = 9
    const expected = [0, 1]

    test('twoSum debe devolver los índices correctos', () => {
        expect(twoSumMap(input, target)).toEqual(expected)
    })
})
