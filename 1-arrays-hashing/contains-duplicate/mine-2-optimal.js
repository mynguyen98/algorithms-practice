export function containsDuplicate(nums) {
  let uniqueNums = new Set()
  for (let i = 0; i < nums.length; i++) {
    if (uniqueNums.has(nums[i])) return true
    uniqueNums.add(nums[i])
  }
  return false
}
console.log(containsDuplicate([1, 2, 3, 4]))

// export function containsDuplicate1(nums) {
//   const uniqueNumbers = new Set(nums)
//   return uniqueNumbers.size !== nums.length
// }
// console.log(containsDuplicate2([1, 2, 3, 4]))
