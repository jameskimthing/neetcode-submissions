class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        s = s.toLowerCase().trim();
        let temp = "";
        for (let char of s) {
            if ("abcdefghijklmnopqrstuvwxyz0123456789".includes(char)) temp += char
        }

        s = temp;
        //console.log(s)
        for (let i = 0; i < s.length/2; i++) {
            if (s[i] == s[s.length-i-1]) continue;
            return false;
        }
        return true
    }
}
