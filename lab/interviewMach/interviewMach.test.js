import {interviewMach} from "./interviewMach.js";

describe('Exercise 1 problem', () => {
    const pass = true
    const expected = true

    test('Exercise 1 has been return true', () => {
        expect(interviewMach(pass)).toEqual(expected)
    })
})
