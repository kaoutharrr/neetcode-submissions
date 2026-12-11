class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let pairs = {
        ")": "(",
        "]": "[",
        "}": "{"
        };
        let stack = []
        for (let c of s)
        {
            if (c === "(" || c === "[" || c === "{")
                stack.push(c)
            else if(stack.length === 0  ||pairs[c] !== stack.pop() )
                return false
        }
        return (stack.length === 0)
    }
}
