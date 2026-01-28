// Problema: Two Sum
// Dado un array de números y un número objetivo (target),
// devuelve los índices de los dos números que suman el target.

// Ejemplo:
// Entrada: nums = [2, 7, 11, 15], target = 9
// Salida: [0, 1]  →  porque nums[0] + nums[1] = 2 + 7 = 9

export const twoSum = (nums, target) => {

    const seen = {}

    for (let i = 0; i < nums.length; i++) {

        const num = nums[i]
        const complement = target - num

        if(seen[complement] !== undefined) {
            const complementIndex = seen[complement]
            return [complementIndex, i]
        }
        seen[num] = i
    }

    return []
}

const nums = [2, 7, 11, 15]
const target = 9

console.log(twoSum(nums, target))
