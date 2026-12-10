class Solution {
    twoSum(nums, target) {
        let map = new Map();

        for (let i = 0; i < nums.length; i++) {
            let rest = target - nums[i];

            if (map.has(rest))
                return [map.get(rest), i];

            map.set(nums[i], i);
        }
    }
}