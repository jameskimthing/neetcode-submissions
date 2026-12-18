class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @returns {number}
     */
    countComponents(n: number, edges: number[][]): number {
        // initialize map
        const map:{[key:number]:number[]}={}
        for (let i=0;i<n;i++)map[i]=[]
        for (const edge of edges) {
            const a=edge[0]; const b=edge[1]
            map[a].push(b); map[b].push(a);
        }

        // loop through
        let count=0;
        const explored:boolean[]=new Array(n).fill(false)
        for (let i=0;i<n;i++) {
            if (explored[i]) continue;
            dfs(i)
            count++;
        }

        function dfs(i:number) {
            if (explored[i]) return;
            explored[i]=true;
            for (const node of map[i]) {
                dfs(node);
            }
        }

        return count;
    }
}
