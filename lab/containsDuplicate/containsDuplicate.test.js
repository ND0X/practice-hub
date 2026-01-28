import { containsDuplicateSet } from './containsDuplicateSet.js'

describe('Contains Duplicate problem', () => {
    const input = [1, 2, 3, 1]
    const expected = true

    test('Contains Duplicate debe retornar si existe un elemento repetido', () => {
        expect(containsDuplicateSet(input)).toEqual(expected)
    })
})
