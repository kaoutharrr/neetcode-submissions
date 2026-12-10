class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let m = new Map
        for(let n of nums)
        {
            m.set(n, (m.get(n) || 0) + 1)
        }
        let arr = [...m]
        arr.sort((a,b)=>(b[1]-a[1]))
        return arr.slice(0,k).map(i=>i[0])
    }
}
