class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let map = new Map()
        for(let i = 0; i < nums.length; i++)
        {
            let rest = target - nums[i]
            if( map.has(rest) && map[rest]!== i)
                return [map.get(rest), i]
            map.set(nums[i], i)

        }

    }
}
