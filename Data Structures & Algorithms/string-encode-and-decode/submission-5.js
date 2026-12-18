class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        //console.log(strs.join("@"))
        if (!strs.length) return "!!NULL!!"
        return strs.join("<-->")
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        //console.log(str.split("@"))
        if (str==="!!NULL!!") return []
        return str.split("<-->")
    }
}
