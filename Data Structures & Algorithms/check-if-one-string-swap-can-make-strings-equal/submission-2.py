class Solution:
    def areAlmostEqual(self, s1: str, s2: str) -> bool:
        prev = ""

        for i in range(len(s1)):
            if s1[i] == s2[i]: continue

            if prev == "": prev = s1[i]
            else:
                if prev == s2[i]: return s1[i+1:] == s2[i+1:]
                return False
        
        if prev == "": return True
        return False