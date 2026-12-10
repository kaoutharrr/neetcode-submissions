class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length)
            return false
        let map= new Map()


        for(let n of s)
        {
            map.set(n, (map.get(n)|| 0) + 1)
        }
        for(let n of t)
        {
            map.set(n, (map.get(n)|| 0) - 1 )
        }

        for (let value of map.values()) {
            if (value !== 0)
                return false;
        }
        return true
    }
}
