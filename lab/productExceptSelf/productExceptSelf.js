export const productExceptSelf = (nums) => {

    const products = Array(nums).fill(1)

    let leftProd = 1
    for (let i = 0; i < nums.length; i++) {
        products[i] = leftProd
        leftProd *= nums[i]

    }

    let rightProd = 1
    for (let i = nums.length - 1; i >= 0; i--) {
        products[i] *= rightProd
        rightProd *= nums[i]
    }

    return products
}