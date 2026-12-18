class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @returns {boolean}
     */
    validTree(n: number, edges: number[][]): boolean {
        const cache=new Array(n).fill(false)
        const map:number[][]=Array.from({length:n},()=>new Array())

        for (const edge of edges) {
            map[edge[0]].push(edge[1])
            map[edge[1]].push(edge[0])
        }

        //console.log(map)
        // map;
        let count=0;
        function cycle(node:number,prev:number): boolean {
            if (cache[node]) return true;
            cache[node]=true
            //console.log(node,prev,map[node])


            for (const ch of map[node]) {
                if (ch==prev) continue;
                if (cycle(ch,node)) return true
            }
            return false;
        }
        for (let i=0;i<n;i++) {
            if (cache[i]) continue;
            if (cycle(i,-1)) return false;
            count++;
        }

        return count==1;
    }
}
