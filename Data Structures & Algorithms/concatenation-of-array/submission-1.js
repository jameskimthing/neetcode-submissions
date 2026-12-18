class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        const s = nums.length;
        const arr = new Array(s* 2);
        console.log(arr)
        for (let i = 0; i < s; i++) {
            arr[i] = nums[i];
            arr[i+s] = nums[i];
        }
        return arr;
    }
}
