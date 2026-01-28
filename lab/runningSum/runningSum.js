export const runningSum = (nums) => {

    const sums = []
    let accumulative = 0

    for(const num of nums) {
        accumulative += num
        sums.push(accumulative)
    }

    return sums
}