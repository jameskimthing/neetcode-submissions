class Solution {
    /**
     * @param {number[][]} grid
     */
    islandsAndTreasure(grid: number[][]): void {
        const INF=2147483647
        const M=grid.length;
        const N=grid[0].length;

        // start from treasure chest
        let st: {i:number,j:number,d:number}[]=[]
        for (let i=0;i<M;i++) {
            for (let j=0;j<N;j++) {
                if (grid[i][j]!==0) continue;
                st.push({i,j,d:0})
            }
        }

        // bfs
        const dirs=[[-1,0],[1,0],[0,-1],[0,1]]
        while (st.length) {
            const sttemp=[]
            for (const node of st) {
              const {i,j,d}=node
              for (const dir of dirs) {
                const ni=i+dir[0];
                const nj=j+dir[1];
                if (ni<0||ni>=M||nj<0||nj>=N) continue;
                if (grid[ni][nj]<d+1) continue;

                sttemp.push({i:ni,j:nj,d:d+1})
                grid[ni][nj]=d+1;
              }
            }
            st=sttemp;
        }
    }
}
