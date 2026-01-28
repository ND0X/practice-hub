export const twoSum = (nums, target) => {
    nums.sort((a, b) => a - b)

    let i = 0
    let j = nums.length - 1

    while (i < j) {
        const sum = nums[i] + nums[j]
        if (sum === target) return [i, j]
        else if (sum < target) i++
        else j--
    }

    return []
}

const nums = [2, 7, 11, 15]
const target = 9

console.log(twoSum(nums, target))
