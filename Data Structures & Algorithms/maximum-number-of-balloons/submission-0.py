class Solution:
    def maxNumberOfBalloons(self, text: str) -> int:
        matches = {
            "b": 0,
            "a": 0,
            "l": 0,
            "o": 0,
            "n": 0,
        }
        for c in text:
            if c in matches:
                matches[c] += 1

        matches["l"] = math.floor(matches["l"]/2)
        matches["o"] = math.floor(matches["o"]/2)

        minimum = min(matches.values())

        return minimum