import {productExceptSelf} from "./productExceptSelf.js";

describe('Product Except Self problem', () => {
    const input = [1, 2, 3, 4]
    const expected = [24, 12, 8, 6]

    test('Product Except Self debe retornar una lista de los productos', () => {
        expect(productExceptSelf(input)).toEqual(expected)
    })
})
