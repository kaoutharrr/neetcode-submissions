class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let minprice = prices[0]
        let maxprofit = 0
        for(let num of prices)
        {
            if(num < minprice)
                minprice = num
            if((num - minprice) > maxprofit)
                maxprofit = num -minprice
        }
        return maxprofit
    }
}
