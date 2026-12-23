import math

class Solution:
    def myPow(self, x: float, n: int) -> float:
        powers: dict[int, float] = {
            0: 1,
            1: x,
        }

        def pow(p: int) -> float:
            is_negative = False
            if p < 0:
                is_negative = True
                p = p*-1

            if p in powers:
                if is_negative: return 1/powers[p]
                return powers[p]

            first_half = math.floor(p/2)
            second_half = math.floor((p+1)/2)
            res = pow(first_half) * pow(second_half) 

            powers[p] = res
            if is_negative: return 1/res
            return res

        return pow(n)
