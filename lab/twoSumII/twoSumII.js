export const twoSumII = (nums, target) => {
    let i = 0
    let j = nums.length - 1

    while (i < j) {
        const sum = nums[i] + nums[j]
        if (sum === target) return [i + 1, j + 1]
        else if (sum < target) i++
        else j--
    }

    return []
}

const nums = [2, 7, 11, 15]
const target = 9

console.log(twoSumII(nums, target))
