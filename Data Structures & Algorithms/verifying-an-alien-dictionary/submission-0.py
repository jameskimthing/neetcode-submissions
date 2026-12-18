class Solution:
    def isAlienSorted(self, words: List[str], order: str) -> bool:

        matches = {}
        for i in range(len(order)):
            matches[order[i]] = i

        for iword in range(1, len(words)):
            prev = words[iword-1]
            curr = words[iword]
            plen = len(prev)
            clen = len(curr)

            #print("compare:", prev, curr)

            for i in range(max(plen, clen)):
                pscore = matches[prev[i]] if i < plen else -1
                cscore = matches[curr[i]] if i < clen else -1

                #print("  ", pscore, cscore)

                if pscore > cscore: return False
                if i >= plen or i >= clen: break
                if prev[i] != curr[i]: break
        
        return True
