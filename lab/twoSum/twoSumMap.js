// Problema: Two Sum
// Dado un array de números y un número objetivo (target),
// devuelve los índices de los dos números que suman el target.

// Ejemplo:
// Entrada: nums = [2, 7, 11, 15], target = 9
// Salida: [0, 1]  →  porque nums[0] + nums[1] = 2 + 7 = 9

export const twoSum = (nums, target) => {
    const map = new Map()

    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i]
        if (map.has(complement)) return [map.get(complement), i]
        map.set(nums[i], i)
    }

    return []
}

const nums = [2, 7, 11, 15]
const target = 9

console.log(twoSum(nums, target))
