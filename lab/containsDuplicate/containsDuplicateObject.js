export const containsDuplicate = (nums) => {
    const seen = {}

    for (let i = 0; i < nums.length; i++) {
        const num = nums[i]
        if (seen[num]) return true
        seen[num] = true
    }

    return false
}

const nums = [1, 2, 3, 4]

console.log(containsDuplicate(nums))