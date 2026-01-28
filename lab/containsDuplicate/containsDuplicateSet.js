export const containsDuplicate = (nums) => {
    const seen = new Set()

    for (const num of nums) {
        if (seen.has(num)) return true
        seen.add(num)
    }

    return false
}

const nums = [1, 2, 3, 1]

console.log(containsDuplicate(nums))