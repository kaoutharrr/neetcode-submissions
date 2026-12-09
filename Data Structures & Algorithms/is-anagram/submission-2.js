class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length)
            return false
        let maps= new Map()
        let mapt = new Map()

        for(let n of s)
        {
            maps.set(n, (maps.get(n)|| 0) + 1)
        }
        for(let n of t)
        {
            mapt.set(n, (mapt.get(n)|| 0) + 1)
        }

        for (let [keys, value] of maps)
        {
            if(!mapt.has(keys) || mapt.get(keys)!==value)
                return false
            
        }
        return true
    }
}
