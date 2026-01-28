export const intersectionOfArrays = (nums1, nums2) => {

    let concurrency = {}
    let uniques = []

    for (const num of nums1) concurrency[num] = (concurrency[num] || 0) + 1

    for (const num of nums2) {
        if (concurrency[num] > 0) {
            uniques.push(num)
            concurrency[num] -= 1
        }

    }

    return uniques
}