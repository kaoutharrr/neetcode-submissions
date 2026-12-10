class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    
    groupAnagrams(strs) {
        let keys= strs.map((str)=>{
            return str.split("").sort().join("")
        })
        let mymap = new Map(keys.map(key => [key, []]));
        for (let i =0 ; i <strs.length; i++)
        {
                mymap.get(keys[i]).push(strs[i]);
        }
        return [...mymap.values()]
    }
}
