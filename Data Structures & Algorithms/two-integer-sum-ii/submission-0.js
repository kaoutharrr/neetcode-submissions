class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let left = 0
        let right = numbers.length - 1
        let sum = 0
        while( left<=right)
        {
            sum = numbers[left ] + numbers[right]
            if (target == sum)
                return[ left + 1, right + 1]
            if (target < sum )
                right--
            else
                left++
        }
        return []
    }
}
