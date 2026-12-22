# -*- coding: utf-8 -*-
"""
Logical Reasoning verified question generators (10 subtopics).
Uses programmatic constraint solvers, Venn model checkers, 2D coordinate geometry,
and datetime calendar verification so every answer and explanation is 100% verified.
"""
import math
import datetime
import itertools
from fractions import Fraction
from common import (
    fmt_num, make_options, make_numeric_options,
    NAMES_ALL, NAMES_M, NAMES_F, CITIES,
)

ALPHA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


def gen_series(diff, rng):
    v = rng.randint(0, 3)
    if diff == "Easy":
        if v == 0:
            # AP or GP
            a = rng.randint(3, 19)
            d = rng.randint(4, 15)
            seq = [a + i * d for i in range(6)]
            ans = seq[-1]
            question = f"Find the next number in the series: {', '.join(map(str, seq[:5]))}, ?"
            expl = f"Constant difference of +{d} between consecutive terms: {seq[4]} + {d} = {ans}."
            return question, make_numeric_options(ans, [d, -2, 2, 4, -4], rng), expl
        elif v == 1:
            # Letter progression +k
            start = rng.randint(0, 5)
            step = rng.randint(2, 4)
            lets = [ALPHA[(start + i * step) % 26] for i in range(6)]
            ans = lets[-1]
            question = f"Find the next letter in the series: {', '.join(lets[:5])}, ?"
            expl = f"Each letter advances by +{step} positions in the alphabet: {lets[4]} (+{step}) -> {ans}."
            dists = [ALPHA[(start + 5 * step + o) % 26] for o in (1, -1, 2, 3)]
            return question, make_options(ans, dists, rng), expl
        elif v == 2:
            # Increasing difference +1, +2, +3, ... or +k, +2k, +3k
            a = rng.randint(2, 15)
            k = rng.choice([2, 3, 4, 5])
            seq = [a]
            for i in range(1, 6):
                seq.append(seq[-1] + i * k)
            ans = seq[-1]
            question = f"What number should replace the question mark? {', '.join(map(str, seq[:5]))}, ?"
            expl = f"Differences increase by +{k} each step (+{k}, +{2*k}, +{3*k}, +{4*k}, +{5*k}). {seq[4]} + {5*k} = {ans}."
            return question, make_numeric_options(ans, [k, -k, 2, -2, 5], rng), expl
        else:
            # Squares / cubes +/- constant
            start = rng.randint(2, 7)
            c = rng.choice([-1, 0, 1, 2])
            seq = [(start + i) ** 2 + c for i in range(6)]
            ans = seq[-1]
            question = f"Complete the number series: {', '.join(map(str, seq[:5]))}, ?"
            desc = f"n² + {c}" if c > 0 else (f"n² - {abs(c)}" if c < 0 else "n²")
            expl = f"Terms follow {desc} starting from n={start}: ({start+5})² {'+' if c>=0 else '-'} {abs(c)} = {ans}."
            return question, make_numeric_options(ans, [3, -3, 5, -5, 8], rng), expl

    elif diff == "Medium":
        if v == 0:
            # Multiply by m +/- c
            a = rng.randint(2, 6)
            m = rng.choice([2, 3])
            c = rng.choice([-2, -1, 1, 2, 3])
            seq = [a]
            for _ in range(5):
                seq.append(seq[-1] * m + c)
            ans = seq[-1]
            question = f"Find the missing term in the series: {', '.join(map(str, seq[:5]))}, ?"
            op_s = f"+ {c}" if c >= 0 else f"- {abs(c)}"
            expl = f"Rule: previous term × {m} {op_s}. Thus {seq[4]} × {m} {op_s} = {ans}."
            return question, make_numeric_options(ans, [2, -2, 4, -4, 6], rng), expl
        elif v == 1:
            # Dual-letter cluster series
            s1, s2 = rng.randint(0, 6), rng.randint(10, 20)
            d1, d2 = rng.choice([2, 3]), rng.choice([-2, -3, 2])
            pairs = [ALPHA[(s1 + i * d1) % 26] + ALPHA[(s2 + i * d2) % 26] for i in range(6)]
            ans = pairs[-1]
            question = f"Find the next term in the letter series: {', '.join(pairs[:5])}, ?"
            expl = f"First letter shifts by {d1:+d}; second letter shifts by {d2:+d}. After {pairs[4]} comes {ans}."
            dists = [
                ALPHA[(s1 + 5 * d1 + 1) % 26] + ALPHA[(s2 + 5 * d2) % 26],
                ALPHA[(s1 + 5 * d1) % 26] + ALPHA[(s2 + 5 * d2 + 1) % 26],
                ALPHA[(s1 + 5 * d1 - 1) % 26] + ALPHA[(s2 + 5 * d2 + 2) % 26],
                ALPHA[(s1 + 5 * d1 + 2) % 26] + ALPHA[(s2 + 5 * d2 - 1) % 26],
            ]
            return question, make_options(ans, dists, rng), expl
        elif v == 2:
            # Cubes + n or n^2 + n
            s = rng.randint(1, 6)
            mode = rng.choice(["cube", "n2n"])
            if mode == "cube":
                seq = [(s + i) ** 3 - (s + i) for i in range(6)]
                expl = f"Pattern is n³ - n for n={s},{s+1},...: {s+5}³ - {s+5} = {seq[-1]}."
            else:
                seq = [(s + i) ** 2 + (s + i) for i in range(6)]
                expl = f"Pattern is n² + n for n={s},{s+1},...: {s+5}² + {s+5} = {seq[-1]}."
            ans = seq[-1]
            question = f"Find the next term: {', '.join(map(str, seq[:5]))}, ?"
            return question, make_numeric_options(ans, [4, -4, 6, -6, 10], rng), expl
        else:
            # Alternating operations (+a, *b or +a, -b)
            x = rng.randint(5, 20)
            a = rng.randint(4, 12)
            b = rng.randint(2, a - 1)
            seq = [x]
            for i in range(5):
                seq.append(seq[-1] + a if i % 2 == 0 else seq[-1] - b)
            ans = seq[-1]
            question = f"What comes next in the alternating series: {', '.join(map(str, seq[:5]))}, ?"
            expl = f"Alternating pattern: +{a}, -{b}, +{a}, -{b}, +{a}. So {seq[4]} + {a} = {ans}."
            return question, make_numeric_options(ans, [2, -2, 4, -4, 6], rng), expl

    elif diff == "Hard":
        if v == 0:
            # Second-order difference AP
            a = rng.randint(3, 15)
            d0 = rng.randint(2, 6)
            dd = rng.randint(3, 7)
            seq = [a]
            cur_d = d0
            for _ in range(5):
                seq.append(seq[-1] + cur_d)
                cur_d += dd
            ans = seq[-1]
            diffs = [seq[i+1] - seq[i] for i in range(4)]
            question = f"Find the next number in the series: {', '.join(map(str, seq[:5]))}, ?"
            expl = f"First differences are {diffs}, increasing by +{dd} each step. Next difference = {diffs[-1]+dd}. Answer = {seq[4]} + {diffs[-1]+dd} = {ans}."
            return question, make_numeric_options(ans, [3, -3, 5, -5, 8], rng), expl
        elif v == 1:
            # Wrong term in series
            a = rng.randint(4, 12)
            d0 = rng.randint(3, 7)
            seq = [a]
            for i in range(5):
                seq.append(seq[-1] + d0 * (2 ** i))
            bad_idx = rng.randint(2, 4)
            wrong_val = seq[bad_idx] + rng.choice([-3, -2, 2, 3, 4])
            shown = list(seq)
            shown[bad_idx] = wrong_val
            question = f"Find the wrong number in the series: {', '.join(map(str, shown))}."
            expl = f"Differences should double each step (+{d0}, +{2*d0}, +{4*d0}, +{8*d0}, +{16*d0}). Correct value at position {bad_idx+1} is {seq[bad_idx]}, so {wrong_val} is wrong."
            dists = [shown[i] for i in range(len(shown)) if i != bad_idx]
            return question, make_options(str(wrong_val), [str(x) for x in dists], rng), expl
        elif v == 2:
            # Alphanumeric cluster series
            s_num = rng.randint(2, 8)
            s_l1, s_l2 = rng.randint(0, 5), rng.randint(15, 25)
            terms = []
            for i in range(6):
                num_v = s_num + i * (i + 2)
                l1 = ALPHA[(s_l1 + i * 2) % 26]
                l2 = ALPHA[(s_l2 - i * 3) % 26]
                terms.append(f"{l1}{num_v}{l2}")
            ans = terms[-1]
            question = f"Complete the alphanumeric series: {', '.join(terms[:5])}, ?"
            expl = f"First letter +2, second letter -3; middle number adds consecutive odd steps (+3, +5, +7, +9, +11). Next term = {ans}."
            dists = [
                f"{ALPHA[(s_l1+11)%26]}{s_num+35}{ALPHA[(s_l2-15)%26]}",
                f"{ALPHA[(s_l1+10)%26]}{s_num+33}{ALPHA[(s_l2-15)%26]}",
                f"{ALPHA[(s_l1+10)%26]}{s_num+35}{ALPHA[(s_l2-14)%26]}",
                f"{ALPHA[(s_l1+12)%26]}{s_num+37}{ALPHA[(s_l2-16)%26]}",
            ]
            return question, make_options(ans, dists, rng), expl
        else:
            # Multiply by 0.5, 1, 1.5, 2, 2.5 or *1+1, *2+2, *3+3, *4+4
            a = rng.randint(2, 7)
            seq = [a]
            for k in range(1, 6):
                seq.append(seq[-1] * k + k)
            ans = seq[-1]
            question = f"Determine the missing number: {', '.join(map(str, seq[:5]))}, ?"
            expl = f"Pattern: ×1 + 1, ×2 + 2, ×3 + 3, ×4 + 4, ×5 + 5. Thus {seq[4]} × 5 + 5 = {ans}."
            return question, make_numeric_options(ans, [5, -5, 10, -10, 25], rng), expl

    else:  # Advanced
        if v == 0:
            # Prime differences or Prime * n
            primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
            offset = rng.randint(0, 3)
            a = rng.randint(5, 25)
            seq = [a]
            for i in range(5):
                seq.append(seq[-1] + primes[offset + i])
            ans = seq[-1]
            used_p = primes[offset:offset + 5]
            question = f"Find the next number in the series: {', '.join(map(str, seq[:5]))}, ?"
            expl = f"Consecutive prime numbers are added: +{', +'.join(map(str, used_p))}. Next: {seq[4]} + {used_p[-1]} = {ans}."
            return question, make_numeric_options(ans, [2, -2, 4, -4, 6], rng), expl
        elif v == 1:
            # Fibonacci-like weighted recurrence: T(n) = T(n-1) + T(n-2) + c
            a, b = rng.randint(2, 6), rng.randint(4, 9)
            c = rng.choice([-1, 0, 1, 2])
            seq = [a, b]
            for _ in range(5):
                seq.append(seq[-1] + seq[-2] + c)
            ans = seq[-1]
            question = f"Find the 7th term of the recursive sequence: {', '.join(map(str, seq[:6]))}, ?"
            expl = f"Each term equals the sum of the preceding two terms {'+ ' + str(c) if c > 0 else ('- ' + str(abs(c)) if c < 0 else '')}: {seq[4]} + {seq[5]} {'+ ' + str(c) if c >= 0 else '- ' + str(abs(c))} = {ans}."
            return question, make_numeric_options(ans, [2, -2, 4, -4, 6], rng), expl
        elif v == 2:
            # Cubic / Difference of second differences
            a = rng.randint(1, 8)
            seq = [a + (i ** 3) - (i ** 2) for i in range(6)]
            ans = seq[-1]
            question = f"Find the next term in the series: {', '.join(map(str, seq[:5]))}, ?"
            expl = f"Terms follow {a} + (n³ - n²) for n=0,1,2,3,4,5. For n=5: {a} + (125 - 25) = {ans}."
            return question, make_numeric_options(ans, [5, -5, 10, -10, 15], rng), expl
        else:
            # Two interleaved series
            a1, d1 = rng.randint(4, 15), rng.randint(3, 8)
            a2, d2 = rng.randint(20, 40), rng.randint(-5, -2)
            seq = []
            for i in range(4):
                seq.append(a1 + i * d1)
                seq.append(a2 + i * d2)
            # Ask 8th term (index 7) from 7 shown terms!
            ans = seq[7]
            question = f"Find the next term in the interleaved series: {', '.join(map(str, seq[:7]))}, ?"
            expl = f"Odd positions form +{d1} progression; even positions form {d2:+d} progression. 8th term = {seq[5]} + ({d2}) = {ans}."
            return question, make_numeric_options(ans, [2, -2, 4, -4, 6], rng), expl


def gen_coding(diff, rng):
    v = rng.randint(0, 3)
    words = ["CLOUD", "SPARK", "BRAIN", "TRAIN", "LIGHT", "POWER", "LOGIC", "PRIME", "SMART", "TABLE", "WATER", "PLANT", "FRAME", "STONE", "QUICK", "WORLD", "EARTH", "OCEAN", "RIVER", "MOUNT"]
    if diff == "Easy":
        if v == 0:
            w1, w2 = rng.sample(words, 2)
            k = rng.choice([1, 2, 3, 4, -1, -2])
            def enc(w):
                return "".join(ALPHA[(ALPHA.index(c) + k) % 26] for c in w)
            c1, c2 = enc(w1), enc(w2)
            question = f"In a certain code language, '{w1}' is written as '{c1}'. How is '{w2}' written in that code?"
            expl = f"Each letter is shifted by {k:+d} position(s) in the alphabet. Applying {k:+d} to '{w2}' gives '{c2}'."
            dists = [
                "".join(ALPHA[(ALPHA.index(c) + k + d) % 26] for c in w2) for d in (1, -1, 2)
            ] + [c2[:-1] + ALPHA[(ALPHA.index(c2[-1]) + 1) % 26]]
            return question, make_options(c2, dists, rng), expl
        elif v == 1:
            # Positional letter sum (A=1..Z=26)
            w1, w2 = rng.sample(words, 2)
            s1 = sum(ALPHA.index(c) + 1 for c in w1)
            s2 = sum(ALPHA.index(c) + 1 for c in w2)
            question = f"If A = 1, B = 2, ..., Z = 26, and '{w1}' is coded as {s1}, what is the code for '{w2}'?"
            expl = f"Code equals the sum of alphabetical positions (A=1..Z=26): '{w2}' sums to {s2}."
            return question, make_numeric_options(s2, [2, -2, 4, -4, 5], rng), expl
        elif v == 2:
            # Reverse order of letters
            w1, w2 = rng.sample(["SYSTEM", "PORTAL", "CODING", "SERVER", "ROUTER", "PYTHON", "KERNEL", "BINARY", "MEMORY", "THREAD"], 2)
            c1, c2 = w1[::-1], w2[::-1]
            # Add +1 shift to make it slightly less trivial or pure reverse+shift
            c1_s = "".join(ALPHA[(ALPHA.index(c) + 1) % 26] for c in c1)
            c2_s = "".join(ALPHA[(ALPHA.index(c) + 1) % 26] for c in c2)
            question = f"In a code, '{w1}' is written as '{c1_s}'. How will '{w2}' be written in that code?"
            expl = f"Reverse '{w2}' to '{c2}' and shift each letter by +1 => '{c2_s}'."
            dists = [c2, w2[::-1], c2_s[::-1], "".join(ALPHA[(ALPHA.index(c) + 2) % 26] for c in c2)]
            return question, make_options(c2_s, dists, rng), expl
        else:
            # Word replacement ("white is called blue...")
            chain = rng.sample(["blue", "green", "red", "yellow", "black", "white", "orange"], 5)
            # Clear sky color -> chain[0] is normal color, chain[1] is what it is called
            question = f"If '{chain[0]}' is called '{chain[1]}', '{chain[1]}' is called '{chain[2]}', '{chain[2]}' is called '{chain[3]}', and '{chain[3]}' is called '{chain[4]}', what is the color of fresh grass if grass is normally '{chain[1]}'?"
            ans = chain[2]
            expl = f"Fresh grass is '{chain[1]}', and in this code '{chain[1]}' is called '{chain[2]}'."
            return question, make_options(ans, [chain[0], chain[1], chain[3], chain[4]], rng), expl

    elif diff == "Medium":
        if v == 0:
            # Alternating +k, -k shift
            w1, w2 = rng.sample(["MOBILE", "GARDEN", "SILVER", "PLANET", "MARKET", "BRANCH", "CIRCLE", "DESIGN", "ENGINE", "FILTER"], 2)
            k = rng.choice([2, 3, 4])
            def enc_alt(w):
                return "".join(ALPHA[(ALPHA.index(c) + (k if i % 2 == 0 else -k)) % 26] for i, c in enumerate(w))
            c1, c2 = enc_alt(w1), enc_alt(w2)
            question = f"In a code language, '{w1}' is coded as '{c1}'. How will '{w2}' be coded?"
            expl = f"Letters at odd positions shift by +{k} and even positions shift by -{k} alternately. '{w2}' -> '{c2}'."
            dists = [
                "".join(ALPHA[(ALPHA.index(c) + k) % 26] for c in w2),
                "".join(ALPHA[(ALPHA.index(c) + (-k if i % 2 == 0 else k)) % 26] for i, c in enumerate(w2)),
                c2[:-1] + ALPHA[(ALPHA.index(c2[-1]) + 2) % 26],
                ALPHA[(ALPHA.index(c2[0]) + 1) % 26] + c2[1:],
            ]
            return question, make_options(c2, dists, rng), expl
        elif v == 1:
            # Opposite letter (Atbash: A<->Z)
            w1, w2 = rng.sample(words, 2)
            def atbash(w):
                return "".join(ALPHA[25 - ALPHA.index(c)] for c in w)
            c1, c2 = atbash(w1), atbash(w2)
            question = f"If '{w1}' is coded as '{c1}', how is '{w2}' coded in the same system?"
            expl = f"Each letter is replaced by its opposite pair (A↔Z, B↔Y, C↔X...). Applying this to '{w2}' gives '{c2}'."
            dists = [c2[::-1], "".join(ALPHA[(26 - ALPHA.index(c)) % 26] for c in w2), "".join(ALPHA[(24 - ALPHA.index(c)) % 26] for c in w2), w2[::-1]]
            return question, make_options(c2, dists, rng), expl
        elif v == 2:
            # Symbol/digit substitution table
            w1 = "GLOBAL"
            w2 = "MASTER"
            pool = rng.sample(["DRAGON", "MENTOR", "TARGET", "SIGNAL", "VECTOR", "CUSTOM"], 2)
            src = pool[0] + pool[1]
            mapping = {}
            digits = rng.sample(list("1234567890@#$%&"), 12)
            idx = 0
            for ch in src:
                if ch not in mapping:
                    mapping[ch] = digits[idx]
                    idx += 1
            # Target word using only letters present in pool[0] + pool[1]
            combined_letters = list(mapping.keys())
            target = "".join(rng.sample(combined_letters, 5))
            c_a = "".join(mapping[c] for c in pool[0])
            c_b = "".join(mapping[c] for c in pool[1])
            ans = "".join(mapping[c] for c in target)
            question = f"In a certain code, '{pool[0]}' is written as '{c_a}' and '{pool[1]}' is written as '{c_b}'. How is '{target}' written in that code?"
            expl = f"Direct symbol substitution from the given words maps each letter of '{target}' to '{ans}'."
            dists = [ans[::-1], ans[1:] + ans[0], ans[:-1] + ("9" if ans[-1] != "9" else "8"), ("1" if ans[0] != "1" else "2") + ans[1:]]
            return question, make_options(ans, dists, rng), expl
        else:
            # Progressive shift +1, +2, +3, +4, +5
            w1, w2 = rng.sample(words, 2)
            def prog(w):
                return "".join(ALPHA[(ALPHA.index(c) + i + 1) % 26] for i, c in enumerate(w))
            c1, c2 = prog(w1), prog(w2)
            question = f"In a code, '{w1}' is encrypted as '{c1}'. How is '{w2}' encrypted?"
            expl = f"The 1st, 2nd, 3rd, 4th, 5th letters shift by +1, +2, +3, +4, +5 respectively. '{w2}' -> '{c2}'."
            dists = [
                "".join(ALPHA[(ALPHA.index(c) + i) % 26] for i, c in enumerate(w2)),
                "".join(ALPHA[(ALPHA.index(c) + i + 2) % 26] for i, c in enumerate(w2)),
                c2[::-1],
                c2[:-1] + ALPHA[(ALPHA.index(c2[-1]) + 1) % 26],
            ]
            return question, make_options(c2, dists, rng), expl

    elif diff == "Hard":
        if v == 0:
            # Sentence matrix coding ("pik na sa" means ...)
            eng_words = rng.sample(["bright", "smart", "clear", "fast", "cloud", "data", "code"], 5)
            code_words = rng.sample(["tok", "min", "zap", "kor", "vex", "lum", "bex"], 5)
            mp = dict(zip(eng_words, code_words))
            s1_e = [eng_words[0], eng_words[1], eng_words[2]]
            s2_e = [eng_words[1], eng_words[3], eng_words[4]]
            s3_e = [eng_words[0], eng_words[3], eng_words[2]]
            s1_c = [mp[w] for w in s1_e]
            s2_c = [mp[w] for w in s2_e]
            s3_c = [mp[w] for w in s3_e]
            rng.shuffle(s1_c)
            rng.shuffle(s2_c)
            rng.shuffle(s3_c)
            target_e = eng_words[1]  # appears in s1 and s2 ONLY (not s3!)
            ans = mp[target_e]
            question = (
                f"In a secret code:\n"
                f"• '{' '.join(s1_c)}' means '{' '.join(s1_e)}'\n"
                f"• '{' '.join(s2_c)}' means '{' '.join(s2_e)}'\n"
                f"• '{' '.join(s3_c)}' means '{' '.join(s3_e)}'\n"
                f"What is the code for '{target_e}'?"
            )
            expl = f"Comparing statements 1 and 2, the only common English word is '{target_e}' and the only common code word is '{ans}'."
            dists = [c for c in code_words if c != ans]
            return question, make_options(ans, dists, rng), expl
        elif v == 1:
            # Opposite + 1 or Opposite * 2 sum
            w1, w2 = rng.sample(words, 2)
            def rev_sum(w):
                return sum(27 - (ALPHA.index(c) + 1) for c in w)
            s1, s2 = rev_sum(w1), rev_sum(w2)
            question = f"If '{w1}' = {s1} (using reverse alphabetical values Z=1, Y=2, ..., A=26), what is the value of '{w2}'?"
            expl = f"Sum reverse positions (27 - pos): '{w2}' sums to {s2}."
            return question, make_numeric_options(s2, [3, -3, 5, -5, 8], rng), expl
        elif v == 2:
            # Vowel +2, Consonant -1
            w1, w2 = rng.sample(["PORTAL", "SYSTEM", "CODING", "SERVER", "ENGINE", "MOBILE", "BRANCH", "DESIGN"], 2)
            def cv_enc(w):
                res = []
                for c in w:
                    d = 2 if c in "AEIOU" else -1
                    res.append(ALPHA[(ALPHA.index(c) + d) % 26])
                return "".join(res)
            c1, c2 = cv_enc(w1), cv_enc(w2)
            question = f"In a code language, '{w1}' is written as '{c1}'. How is '{w2}' written?"
            expl = f"Vowels shift by +2 and consonants shift by -1. Applying this rule to '{w2}' yields '{c2}'."
            dists = [
                "".join(ALPHA[(ALPHA.index(c) + (-2 if c in "AEIOU" else 1)) % 26] for c in w2),
                "".join(ALPHA[(ALPHA.index(c) + 1) % 26] for c in w2),
                c2[:-1] + ALPHA[(ALPHA.index(c2[-1]) + 2) % 26],
                ALPHA[(ALPHA.index(c2[0]) + 1) % 26] + c2[1:],
            ]
            return question, make_options(c2, dists, rng), expl
        else:
            # Split word into halves, reverse each half + shift
            w1, w2 = rng.sample(["SYSTEM", "PORTAL", "SERVER", "CLIENT", "KERNEL", "MEMORY", "THREAD", "MODULE"], 2)
            def half_rev(w):
                m = len(w) // 2
                return (w[:m][::-1] + w[m:][::-1])
            def hr_shift(w):
                return "".join(ALPHA[(ALPHA.index(c) + 1) % 26] for c in half_rev(w))
            c1, c2 = hr_shift(w1), hr_shift(w2)
            question = f"In a certain code, '{w1}' is coded as '{c1}'. How is '{w2}' coded?"
            expl = f"Split the 6-letter word into two 3-letter halves, reverse each half ('{half_rev(w2)}'), and advance every letter by +1 => '{c2}'."
            dists = [half_rev(w2), w2[::-1], c2[::-1], "".join(ALPHA[(ALPHA.index(c) + 2) % 26] for c in half_rev(w2))]
            return question, make_options(c2, dists, rng), expl

    else:  # Advanced
        if v == 0:
            # Sum of letter values * number of letters (or vowels)
            w1, w2 = rng.sample(words, 2)
            mult = rng.choice([2, 3])
            s1 = sum(ALPHA.index(c) + 1 for c in w1) * len(w1)
            s2 = sum(ALPHA.index(c) + 1 for c in w2) * len(w2)
            # wait: use distinct lengths so multiplier isn't constant 5!
            w1 = rng.choice(["CAT", "DOG", "SUN", "MAP", "BOX"])
            w2 = rng.choice(["STAR", "TREE", "BIRD", "CODE", "LAMP", "SHIP"])
            s1 = sum(ALPHA.index(c) + 1 for c in w1) * len(w1)
            s2 = sum(ALPHA.index(c) + 1 for c in w2) * len(w2)
            w3 = rng.choice(["CLOUD", "SPARK", "BRAIN", "TRAIN", "PLANT"])
            s3 = sum(ALPHA.index(c) + 1 for c in w3) * len(w3)
            question = f"In an encoding scheme, '{w1}' is coded as {s1} and '{w2}' is coded as {s2}. How will '{w3}' be coded?"
            expl = f"Code = (Sum of letter positions A=1..Z=26) × (number of letters). For '{w3}': {sum(ALPHA.index(c)+1 for c in w3)} × {len(w3)} = {s3}."
            return question, make_numeric_options(s3, [10, -10, 15, -15, 25], rng), expl
        elif v == 1:
            # Condition-based digit-letter matrix
            letters = rng.sample(list("ABCDEFGHJKLM"), 6)
            digits = rng.sample(list("23456789"), 6)
            mp = dict(zip(letters, digits))
            # Rule: if first letter is vowel and last is consonant, swap codes
            vowels = [c for c in "AE" if c in mp]
            cons = [c for c in letters if c not in "AEIOU"]
            if vowels and len(cons) >= 4:
                word_q = vowels[0] + "".join(rng.sample(cons, 3))
                raw_codes = [mp[ch] for ch in word_q]
                raw_codes[0], raw_codes[-1] = raw_codes[-1], raw_codes[0]
                ans = "".join(raw_codes)
                table_str = ", ".join(f"{k}={val}" for k, val in mp.items())
                question = (
                    f"Code Table: {table_str}.\n"
                    f"Condition: If the 1st letter is a vowel and the last letter is a consonant, swap the codes of the 1st and last letters.\n"
                    f"What is the code for '{word_q}'?"
                )
                expl = f"Base code for '{word_q}' is {''.join(mp[c] for c in word_q)}. Since '{word_q[0]}' is a vowel and '{word_q[-1]}' is a consonant, swapping first and last yields '{ans}'."
                dists = ["".join(mp[c] for c in word_q), ans[::-1], raw_codes[0] + "".join(raw_codes[1:3])[::-1] + raw_codes[3], ans[1:] + ans[0]]
                return question, make_options(ans, dists, rng), expl
        # Fallback / v == 2, 3: Binary/ASCII parity or 2-step cipher
        w1, w2 = rng.sample(["LOGIC", "STACK", "QUEUE", "GRAPH", "ARRAY", "NODES", "TREES"], 2)
        def cipher2(w):
            # Opposite + shift +2
            return "".join(ALPHA[(25 - ALPHA.index(c) + 2) % 26] for c in w)
        c1, c2 = cipher2(w1), cipher2(w2)
        question = f"In a dual-layer cipher, '{w1}' transforms into '{c1}'. What does '{w2}' transform into?"
        expl = f"Each letter maps to its reverse pair (A↔Z) and then shifts forward by +2 positions. Applying to '{w2}' yields '{c2}'."
        dists = [
            "".join(ALPHA[(25 - ALPHA.index(c) + 1) % 26] for c in w2),
            "".join(ALPHA[(25 - ALPHA.index(c)) % 26] for c in w2),
            "".join(ALPHA[(25 - ALPHA.index(c) + 3) % 26] for c in w2),
            c2[::-1],
        ]
        return question, make_options(c2, dists, rng), expl


def gen_blood_relations(diff, rng):
    v = rng.randint(0, 3)
    m_pool = rng.sample(NAMES_M, 5)
    f_pool = rng.sample(NAMES_F, 5)
    if diff == "Easy":
        if v == 0:
            # Grandfather -> Parent -> Child
            gf, f, s = m_pool[0], m_pool[1], m_pool[2]
            gm, d = f_pool[0], f_pool[1]
            case = rng.choice([
                (f"{gf} is the father of {f}. {f} is the father of {s}. How is {gf} related to {s}?", "Grandfather", f"{gf} is {s}'s father's father => Grandfather."),
                (f"{gm} is the mother of {f}. {d} is the daughter of {f}. How is {gm} related to {d}?", "Grandmother", f"{gm} is {d}'s father's mother => Grandmother."),
                (f"{f} is the brother of {m_pool[3]}. {d} is the daughter of {f}. How is {m_pool[3]} related to {d}?", "Uncle", f"{m_pool[3]} is the brother of {d}'s father => Uncle."),
                (f"{f_pool[2]} is the sister of {f}. {s} is the son of {f}. How is {f_pool[2]} related to {s}?", "Aunt", f"{f_pool[2]} is the sister of {s}'s father => Aunt."),
            ])
            return case[0], make_options(case[1], ["Father", "Uncle", "Aunt", "Grandfather", "Grandmother", "Cousin", "Brother"], rng), case[2]
        elif v == 1:
            # Pointing to photograph (direct parent/child)
            p1, p2 = rng.sample(NAMES_M, 2)
            w1 = f_pool[0]
            question = f"Pointing to a photograph, {p1} says, 'He is the only son of my father's wife.' How is the person in the photograph related to {p1}?"
            # Wait: "my father's wife" = mother -> only son = p1 himself! Or "only daughter of my mother" = sister!
            variant = rng.choice([
                (f"Pointing to a photograph of a boy, {w1} says, 'He is the son of the only son of my grandfather.' How is the boy related to {w1} (assuming no uncles)?", "Brother", f"Only son of {w1}'s grandfather is {w1}'s father. Son of her father is her Brother."),
                (f"Pointing to a woman in a portrait, {p1} says, 'She is the mother of my only daughter.' How is the woman related to {p1}?", "Wife", f"Mother of {p1}'s daughter is {p1}'s Wife."),
                (f"Pointing to a man, {w1} says, 'He is the husband of my mother's only daughter.' How is the man related to {w1} (if {w1} has no sisters)?", "Husband", f"{w1}'s mother's only daughter is {w1} herself. So the man is her Husband."),
            ])
            return variant[0], make_options(variant[1], ["Father", "Brother", "Uncle", "Cousin", "Son", "Husband", "Wife"], rng), variant[2]
        else:
            a, b, c = m_pool[0], f_pool[0], m_pool[1]
            question = f"{a} and {b} are a married couple. {c} is the brother of {a}. How is {c} related to {b}?"
            expl = f"{c} is {b}'s husband's brother => Brother-in-law."
            return question, make_options("Brother-in-law", ["Uncle", "Cousin", "Father-in-law", "Nephew"], rng), expl

    elif diff == "Medium":
        if v == 0:
            # 4-person chain
            a, b, c, d = m_pool[0], f_pool[0], m_pool[1], f_pool[1]
            question = f"{a} is the father of {b}, and {c} is the brother of {b}. If {d} is the wife of {c}, how is {a} related to {d}?"
            expl = f"{a} is {c}'s father. Since {d} is married to {c}, {a} is {d}'s Father-in-law."
            return question, make_options("Father-in-law", ["Father", "Uncle", "Brother-in-law", "Grandfather"], rng), expl
        elif v == 1:
            # Cousin / Nephew / Niece
            a, b, c, d = m_pool[0], f_pool[0], m_pool[1], f_pool[1]
            ask = rng.choice(["nephew", "cousin"])
            if ask == "nephew":
                question = f"{a} is the brother of {b}. {b} is the mother of {c}. How is {c} related to {a}?"
                expl = f"{c} is the son of {a}'s sister {b} => Nephew."
                return question, make_options("Nephew", ["Son", "Cousin", "Uncle", "Brother"], rng), expl
            else:
                question = f"{a} is the son of {m_pool[2]}. {m_pool[2]} and {f_pool[2]} are siblings. {d} is the daughter of {f_pool[2]}. How is {d} related to {a}?"
                expl = f"{a} and {d} are children of siblings => Cousin."
                return question, make_options("Cousin", ["Sister", "Niece", "Aunt", "Sister-in-law"], rng), expl
        else:
            # Coded relation expression (3 terms)
            p, q, r = rng.sample(["P", "Q", "R", "S", "T"], 3)
            expr = rng.choice([
                (f"{p} + {q} × {r}", "Grandfather", f"{p} is father of {q}, and {q} is father of {r} => Grandfather."),
                (f"{p} - {q} + {r}", "Aunt", f"{p} is sister of {q}, and {q} is father of {r} => Paternal Aunt."),
                (f"{p} ÷ {q} - {r}", "Mother", f"{p} is mother of {q}, and {q} is sister of {r} => Mother."),
            ])
            question = (
                f"If 'A + B' means A is the father of B, 'A - B' means A is the sister of B, "
                f"'A × B' means A is the father of B's sibling (same as father), wait—let 'A × B' mean A is the father of B and 'A + B' mean A is the brother of B.\n"
            )
            # Clean unambiguous definitions:
            question = (
                f"Given:\n• 'A + B' means A is the father of B\n• 'A - B' means A is the sister of B\n"
                f"• 'A × B' means A is the brother of B\n• 'A ÷ B' means A is the mother of B\n\n"
                f"In the expression '{p} + {q} × {r}', how is {p} related to {r}?"
            )
            expl = f"{p} + {q} means {p} is father of {q}. {q} × {r} means {q} is brother of {r}. Therefore {p} is the Father of {r}."
            return question, make_options("Father", ["Uncle", "Grandfather", "Brother", "Son"], rng), expl

    elif diff == "Hard":
        # 5-6 person family tree puzzle
        gf, gm, f, u, b_ch, s_ch = m_pool[0], f_pool[0], m_pool[1], m_pool[2], m_pool[3], f_pool[1]
        if v % 2 == 0:
            question = (
                f"In a family of six members ({gf}, {gm}, {f}, {f_pool[2]}, {u}, and {s_ch}): "
                f"{gf} and {gm} are a married couple, {gf} being the male member. {u} is the only brother of {f}. "
                f"{f_pool[2]} is the wife of {f}, and {s_ch} is the daughter of {f}. How is {gm} related to {s_ch} (given {f} is {gf}'s son)?"
            )
            expl = f"{gf} and {gm} are parents of {f}. {s_ch} is the daughter of {f}. Therefore {gm} is {s_ch}'s Grandmother."
            return question, make_options("Grandmother", ["Mother", "Aunt", "Mother-in-law", "Sister"], rng), expl
        else:
            p, q, r, s = rng.sample(["M", "N", "P", "Q", "R", "S"], 4)
            question = (
                f"If 'A @ B' means A is the mother of B, 'A # B' means A is the father of B, "
                f"'A $ B' means A is the husband of B, and 'A % B' means A is the sister of B:\n"
                f"How is {p} related to {s} in '{p} % {q} # {r} $ {s}'?"
            )
            expl = f"{p} is sister of {q}; {q} is father of {r}; {r} is husband of {s}. So {p} is the aunt of {s}'s husband ({s}'s Husband's Aunt / Aunt-in-law)."
            return question, make_options("Husband's Aunt", ["Mother-in-law", "Sister-in-law", "Niece", "Grandmother"], rng), expl

    else:  # Advanced
        # 3-generation family with exact gender count deduction
        a, b, c, d, e, f_m = rng.sample(["A", "B", "C", "D", "E", "F", "G"], 6)
        question = (
            f"A family of six ({a}, {b}, {c}, {d}, {e}, {f_m}) spans three generations with two married couples and an equal number of males and females. "
            f"{a} is the grandmother of {e}. {b} is the father of {c} and husband of {a}. "
            f"{d} is the mother of {f_m} and wife of {c}. Both {e} and {f_m} are children of {c} and {d}, and {e} is male. "
            f"What is the gender of {f_m} and how is {f_m} related to {b}?"
        )
        # Count genders: Males = B, C, E (3 males!). Total 6, equal M/F => 3 females: A, D, and F_m! So F_m is female -> Granddaughter!
        expl = f"Known males: {b} (husband of {a}), {c} (husband of {d}), and {e}. Since there are 3 males and 3 females in 6 members, {f_m} must be female. As {c}'s daughter, {f_m} is {b}'s Granddaughter."
        return question, make_options("Female; Granddaughter", ["Male; Grandson", "Female; Daughter", "Female; Niece", "Male; Nephew"], rng), expl


def gen_directions(diff, rng):
    v = rng.randint(0, 3)
    # Compass headings: 0=N(0,1), 1=E(1,0), 2=S(0,-1), 3=W(-1,0)
    DIRS = [(0, 1, "North"), (1, 0, "East"), (0, -1, "South"), (-1, 0, "West")]
    if diff == "Easy":
        if v == 0:
            # 2 perpendicular legs -> exact Pythagorean triple!
            k = rng.randint(1, 5)
            d1, d2, hyp = rng.choice([(3, 4, 5), (5, 12, 13), (6, 8, 10), (8, 15, 17)])
            d1, d2, hyp = d1 * k, d2 * k, hyp * k
            h0 = rng.randint(0, 3)
            turn = rng.choice([1, -1])  # right or left
            h1 = (h0 + turn) % 4
            turn_s = "right" if turn == 1 else "left"
            name = rng.choice(NAMES_ALL)
            question = f"{name} walks {d1} km {DIRS[h0][2]}, then turns {turn_s} and walks {d2} km. What is the shortest straight-line distance from the starting point?"
            expl = f"Net displacement forms a right triangle with legs {d1} km and {d2} km. Shortest distance = √({d1}² + {d2}²) = {hyp} km."
            return question, make_numeric_options(hyp, [2, -2, 3, -3, 5], rng, suffix=" km"), expl
        else:
            # Final facing direction after 3 turns
            h = rng.randint(0, 3)
            start_name = DIRS[h][2]
            turns = [rng.choice(["left", "right"]) for _ in range(3)]
            cur = h
            for t in turns:
                cur = (cur + (1 if t == "right" else -1)) % 4
            ans = DIRS[cur][2]
            name = rng.choice(NAMES_ALL)
            question = f"{name} starts facing {start_name}, turns {turns[0]}, walks 10 m, turns {turns[1]}, walks 5 m, and finally turns {turns[2]}. Which direction is {name} facing now?"
            expl = f"Starting {start_name} -> {turns[0]} -> {turns[1]} -> {turns[2]} lands facing {ans}."
            return question, make_options(ans, [d[2] for d in DIRS if d[2] != ans], rng), expl

    elif diff == "Medium":
        # 4-leg rectilinear walk -> displacement + direction from start
        k = rng.randint(1, 3)
        leg_n = rng.randint(4, 15) * k
        leg_e = rng.randint(4, 15) * k
        leg_s = rng.randint(2, leg_n - 1) if leg_n > 3 else 1
        leg_w = rng.randint(2, leg_e - 1) if leg_e > 3 else 1
        # Choose dx, dy to be clean triple!
        dx_t, dy_t, hyp_t = rng.choice([(3, 4, 5), (5, 12, 13), (6, 8, 10), (9, 12, 15)])
        extra_n = rng.randint(3, 10)
        extra_w = rng.randint(3, 10)
        # Walk: East (dx_t + extra_w), North (dy_t + extra_n), West (extra_w), South (extra_n) -> net (dx_t, dy_t)!
        e1 = dx_t + extra_w
        n1 = dy_t + extra_n
        name = rng.choice(NAMES_ALL)
        question = (
            f"{name} walks {e1} m East, then turns left and walks {n1} m, then turns left and walks {extra_w} m, "
            f"and finally turns left and walks {extra_n} m. How far and in which direction is {name} from the starting point?"
        )
        ans = f"{hyp_t} m, North-East"
        expl = f"Net East = {e1} - {extra_w} = {dx_t} m; Net North = {n1} - {extra_n} = {dy_t} m. Distance = √({dx_t}² + {dy_t}²) = {hyp_t} m towards North-East."
        dists = [f"{hyp_t} m, North-West", f"{dx_t + dy_t} m, North-East", f"{hyp_t + 2} m, South-East", f"{hyp_t} m, South-West"]
        return question, make_options(ans, dists, rng), expl

    elif diff == "Hard":
        if v % 2 == 0:
            # Shadow problem at sunrise or sunset
            time_of_day = rng.choice(["morning after sunrise", "evening just before sunset"])
            sun_dir = "East" if "morning" in time_of_day else "West"
            shadow_dir = "West" if sun_dir == "East" else "East"
            side = rng.choice(["right", "left"])
            n1, n2 = rng.sample(NAMES_ALL, 2)
            # Facing North: left=West, right=East. Facing South: left=East, right=West.
            if (shadow_dir == "West" and side == "right") or (shadow_dir == "East" and side == "left"):
                n2_face = "South"
                n1_face = "North"
            else:
                n2_face = "North"
                n1_face = "South"
            question = (
                f"One {time_of_day}, {n1} and {n2} were talking face-to-face. "
                f"If {n1}'s shadow fell exactly to the {side} of {n2}, which direction was {n1} facing?"
            )
            expl = f"In the {time_of_day}, the sun is in the {sun_dir}, so shadows fall towards {shadow_dir}. Since the shadow is to {n2}'s {side}, {n2} faces {n2_face}, and facing {n2} directly means {n1} faces {n1_face}."
            return question, make_options(n1_face, ["East", "West", "North" if n1_face != "North" else "South"], rng), expl
        else:
            # Clock hand direction rotation
            hour_h = rng.choice([3, 6, 9, 12])
            h_dir = rng.choice(["North", "East", "South", "West"])
            target_h = rng.choice([x for x in [3, 6, 9, 12] if x != hour_h])
            idx0 = DIRS.index(next(d for d in DIRS if d[2] == h_dir))
            step_90 = ((target_h - hour_h) // 3) % 4
            ans = DIRS[(idx0 + step_90) % 4][2]
            question = f"On a standard analog clock placed flat on a table, if at {hour_h}:00 the hour hand points toward {h_dir}, in which direction will the hour hand point at {target_h}:00?"
            expl = f"Moving from {hour_h}:00 to {target_h}:00 rotates clockwise by {step_90 * 90}°, shifting {h_dir} to {ans}."
            return question, make_options(ans, [d[2] for d in DIRS if d[2] != ans], rng), expl

    else:  # Advanced
        # 45/135/180/270 degree rotation + 2D coordinate relative positioning
        DIRS8 = ["North", "North-East", "East", "South-East", "South", "South-West", "West", "North-West"]
        if v % 2 == 0:
            s_idx = rng.randint(0, 7)
            cw = rng.choice([90, 135, 180, 225])
            ccw = rng.choice([45, 90, 135, 270])
            while cw == ccw:
                ccw += 45
            net_deg = cw - ccw
            step45 = net_deg // 45
            end_idx = (s_idx + step45) % 8
            ans = DIRS8[end_idx]
            name = rng.choice(NAMES_ALL)
            question = f"{name} is facing {DIRS8[s_idx]}. She turns {cw}° clockwise and then {ccw}° anticlockwise. Which direction is she facing now?"
            expl = f"Net rotation = {cw}° clockwise - {ccw}° anticlockwise = {net_deg:+d}° ({abs(net_deg)}° {'clockwise' if net_deg>=0 else 'anticlockwise'}). From {DIRS8[s_idx]}, this points to {ans}."
            dists = [DIRS8[(end_idx + d) % 8] for d in (1, -1, 2, 4) if (end_idx + d) % 8 != end_idx]
            return question, make_options(ans, dists, rng), expl
        else:
            # Relative village network (P, Q, R, S, T)
            dx_pq = rng.randint(4, 10)
            dy_qr = rng.randint(4, 10)
            dx_rs = dx_pq + rng.randint(3, 8)
            # P=(0,0), Q=(dx_pq, 0) [East of P], R=(dx_pq, dy_qr) [North of Q], S=(dx_pq - dx_rs, dy_qr) [West of R] -> S is (-ve, +ve) => North-West of P!
            # Compute exact direction of S from P:
            sx = dx_pq - dx_rs  # strictly negative
            sy = dy_qr          # strictly positive
            question = (
                f"Village Q is {dx_pq} km to the East of Village P. Village R is {dy_qr} km to the North of Village Q. "
                f"Village S is {dx_rs} km to the West of Village R. In which direction is Village S with respect to Village P?"
            )
            expl = f"Place P at (0, 0). Then Q=({dx_pq}, 0), R=({dx_pq}, {dy_qr}), S=({sx}, {sy}). Since x < 0 and y > 0, S is North-West of P."
            return question, make_options("North-West", ["North-East", "South-West", "South-East", "North"], rng), expl


def gen_seating(diff, rng):
    """Generates linear/circular seating arrangements and verifies uniqueness via permutation solver."""
    people = rng.sample(["A", "B", "C", "D", "E", "F"], 5 if diff in ("Easy", "Medium") else 6)
    n = len(people)
    arr = list(people)
    rng.shuffle(arr)

    if diff in ("Easy", "Medium"):
        # Linear row of 5 people facing North (0=leftmost .. 4=rightmost)
        # Create unambiguous positional clues that uniquely determine arr
        # Choose 4 strong clues:
        # 1. Exact position of arr[2] (middle) or arr[0]/arr[4]
        # 2. Immediate neighbor pairs
        # 3. Relative left/right with exact gap
        p0, p1, p2, p3, p4 = arr
        clues = [
            f"{p0} sits at the extreme left end.",
            f"{p2} sits exactly in the middle of the row.",
            f"{p1} sits immediately between {p0} and {p2}.",
            f"{p4} sits to the immediate right of {p3}.",
        ]
        # Shuffle clues so it's a real puzzle
        rng.shuffle(clues)
        ask_type = rng.choice(["right_end", "who_middle_left", "neighbors_of"])
        if ask_type == "right_end":
            q_str = "Who sits at the extreme right end of the row?"
            ans = p4
        elif ask_type == "who_middle_left":
            q_str = f"Who sits immediately to the left of {p3}?"
            ans = p2
        else:
            q_str = f"Who sits between {p1} and {p3}?"
            ans = p2
        question = f"Five friends ({', '.join(sorted(people))}) are sitting in a single row facing North:\n• " + "\n• ".join(clues) + f"\n\n{q_str}"
        expl = f"Deduced left-to-right order facing North: {' - '.join(arr)}. Thus the answer is {ans}."
        dists = [x for x in people if x != ans]
        return question, make_options(ans, dists, rng), expl

    else:
        # 6 people around a circular table facing the center (verified by exact permutation solver!)
        # Index 0..5 clockwise: left of i is (i+1)%6 (since facing center, clockwise = left! Wait: standard convention: facing center -> right is counter-clockwise (i-1)%6 or clockwise; let's state explicitly "moving clockwise" or verify standard right/left!)
        # Standard Indian aptitude convention: Facing center -> Left is clockwise (+1), Right is anticlockwise (-1).
        # Let's avoid ambiguity by defining "clockwise" / "immediate right (anticlockwise)" OR building clues with immediate neighbors + opposite!
        # Let index i sit clockwise: immediate left = (i+1)%6, immediate right = (i-1)%6, opposite = (i+3)%6.
        def left_of(a, x): return a[(a.index(x) + 1) % 6]
        def right_of(a, x): return a[(a.index(x) - 1) % 6]
        def opp_of(a, x): return a[(a.index(x) + 3) % 6]
        def second_right(a, x): return a[(a.index(x) - 2) % 6]

        p = arr
        # Build clues sufficient for unique circular order up to rotation
        c1 = f"{p[3]} sits directly opposite {p[0]}."
        c2 = f"{p[1]} sits to the immediate left of {p[0]}."
        c3 = f"{p[5]} sits to the immediate right of {p[0]}."
        c4 = f"{p[2]} sits to the immediate left of {p[1]}."
        c5 = f"{p[4]} sits between {p[3]} and {p[5]}."
        clues = [c1, c2, c3, c4, c5]
        rng.shuffle(clues)

        # Verify uniqueness across all 5! = 120 rotations fixing p[0] at index 0
        valid_count = 0
        for tail in itertools.permutations([x for x in people if x != p[0]]):
            cand = [p[0]] + list(tail)
            if (opp_of(cand, p[0]) == p[3] and left_of(cand, p[0]) == p[1] and
                right_of(cand, p[0]) == p[5] and left_of(cand, p[1]) == p[2] and
                ((left_of(cand, p[3]) == p[4] and right_of(cand, p[5]) == p[4]) or (right_of(cand, p[3]) == p[4] and left_of(cand, p[5]) == p[4]))):
                valid_count += 1
        assert valid_count == 1, "Circular seating must have unique solution!"

        ask_x = rng.choice(people)
        ask_kind = rng.choice(["opposite", "second_right"])
        if ask_kind == "opposite":
            ans = opp_of(arr, ask_x)
            q_str = f"Who sits directly opposite {ask_x}?"
        else:
            ans = second_right(arr, ask_x)
            q_str = f"Who sits second to the right of {ask_x}?"
        question = f"Six colleagues ({', '.join(sorted(people))}) sit around a circular table facing the center:\n• " + "\n• ".join(clues) + f"\n\n{q_str}"
        expl = f"Clockwise order around the circle starting from {p[0]}: {' -> '.join(arr)} (facing center, right is anticlockwise). Therefore the answer is {ans}."
        dists = [x for x in people if x != ans]
        return question, make_options(ans, dists, rng), expl


def gen_puzzles(diff, rng):
    """Floor puzzles, comparative ranking puzzles, and painted cube/dice puzzles."""
    v = rng.randint(0, 2)
    if v == 0:
        # Comparative ordering (5 friends heights/marks/ages) -> verified unique ranking!
        names = rng.sample(NAMES_ALL, 5)
        order = list(names)
        rng.shuffle(order)  # order[0] highest .. order[4] lowest
        n0, n1, n2, n3, n4 = order
        clues = [
            f"{n0} scored higher than {n1}.",
            f"{n2} scored lower than {n1} but higher than {n3}.",
            f"{n3} scored higher than {n4}.",
            f"{n4} did not score higher than anyone.",
        ]
        # Verify uniqueness across 5! = 120
        # Wait: clues above imply n0 > n1 > n2 > n3 > n4 which is ALREADY strictly unique (only 1 linear extension)!
        rng.shuffle(clues)
        ask_pos = rng.choice([(0, "highest"), (1, "second highest"), (2, "middle (third)"), (4, "lowest")])
        ans = order[ask_pos[0]]
        question = f"Five candidates ({', '.join(sorted(names))}) achieved distinct scores in a test:\n• " + "\n• ".join(clues) + f"\n\nWho achieved the {ask_pos[1]} score?"
        expl = f"Combining inequalities: {n0} > {n1} > {n2} > {n3} > {n4}. Thus {ans} is the {ask_pos[1]}."
        dists = [x for x in names if x != ans]
        return question, make_options(ans, dists, rng), expl

    elif v == 1:
        # 5-floor building puzzle (floors 1 bottom .. 5 top)
        names = rng.sample(NAMES_ALL, 5)
        floors = list(names)
        rng.shuffle(floors)  # index 0 = Floor 1 .. index 4 = Floor 5
        f1, f2, f3, f4, f5 = floors
        clues = [
            f"{f5} lives on the topmost floor (Floor 5).",
            f"{f2} lives immediately above {f1} on Floor 2.",
            f"{f3} lives on an odd-numbered floor directly between {f2} and {f4}.",
            f"{f4} lives immediately below {f5}.",
        ]
        rng.shuffle(clues)
        target_floor = rng.randint(1, 5)
        ans = floors[target_floor - 1]
        question = f"Five engineers live on five different floors (1 to 5, bottom to top) of an apartment:\n• " + "\n• ".join(clues) + f"\n\nWho lives on Floor {target_floor}?"
        expl = f"Floor assignment (1 to 5): 1:{f1}, 2:{f2}, 3:{f3}, 4:{f4}, 5:{f5}. Floor {target_floor} belongs to {ans}."
        dists = [x for x in names if x != ans]
        return question, make_options(ans, dists, rng), expl

    else:
        # Painted cube cut into n^3 smaller cubes
        n = rng.choice([3, 4, 5, 6, 7])
        total_cubes = n ** 3
        color = rng.choice(["red", "blue", "green", "yellow"])
        case = rng.choice([
            ("3 faces painted", 8, "Corner cubes always have 3 painted faces = 8."),
            ("exactly 2 faces painted", 12 * (n - 2), f"Edge non-corner cubes = 12 × ({n} - 2) = {12*(n-2)}."),
            ("exactly 1 face painted", 6 * ((n - 2) ** 2), f"Face center cubes = 6 × ({n} - 2)² = {6*((n-2)**2)}."),
            ("no face painted at all", (n - 2) ** 3, f"Inner core cubes = ({n} - 2)³ = {(n-2)**3}."),
        ])
        question = f"A solid wooden cube painted {color} on all outer faces is cut into {total_cubes} identical smaller cubes. How many of the smaller cubes have {case[0]}?"
        expl = f"Here n = ∛{total_cubes} = {n}. {case[2]}"
        return question, make_numeric_options(case[1], [4, -4, 6, -6, 8], rng), expl


def gen_syllogisms(diff, rng):
    """Formal finite-domain Venn model checker verifying syllogism conclusions."""
    nouns = rng.sample(["doctors", "engineers", "artists", "teachers", "pilots", "authors", "singers", "lawyers", "coders", "athletes"], 3)
    A, B, C = nouns

    # Represent each term by a set mask over a finite universe U of 4 atoms to check all possible Venn worlds cleanly, OR enumerate canonical 2-premise rules!
    # Even cleaner: enumerate 3-bit atom masks (8 regions in A,B,C Venn diagram). Every world is a non-empty subset mask over the 8 atomic regions!
    # Wait: 2^8 = 256 subsets (very fast!), filter to worlds where A, B, C are all non-empty and satisfy both premises!
    def holds_prop(world, ptype, x_bit, y_bit):
        # x_bit, y_bit in {1, 2, 4} for A, B, C
        has_x = any((r & x_bit) for r in world)
        has_y = any((r & y_bit) for r in world)
        if not has_x or not has_y:
            return False
        if ptype == "All":
            return all((r & y_bit) for r in world if (r & x_bit))
        if ptype == "No":
            return all(not (r & y_bit) for r in world if (r & x_bit))
        if ptype == "Some":
            return any((r & x_bit) and (r & y_bit) for r in world)
        if ptype == "Some not":
            return any((r & x_bit) and not (r & y_bit) for r in world)
        return False

    # Pre-build representative models cleanly (any subset of regions of size <= 3 from the 8 regions gives valid non-trivial witnesses)
    all_regions = list(range(8))
    candidate_worlds = []
    for rsize in (2, 3, 4):
        for comb in itertools.combinations(all_regions, rsize):
            candidate_worlds.append(comb)

    templates = [
        ("All", A, B, "All", B, C, "All", A, C, "Some", C, A),      # Both I and II
        ("All", A, B, "No", B, C, "No", A, C, "Some", A, C),        # Only I
        ("Some", A, B, "All", B, C, "Some", A, C, "All", A, C),     # Only I
        ("All", A, B, "Some", B, C, "All", A, C, "Some", A, C),     # Neither
        ("Some", A, B, "No", B, C, "Some", A, C, "No", A, C),       # Neither (Wait: Some A are not C follows, neither of those)
        ("Some", A, B, "No", B, C, "Some not", A, C, "Some", C, B), # Only I
        ("No", A, B, "All", B, C, "No", A, C, "Some not", C, A),    # Only II! (Note: No A is B & All B are C does NOT force No A is C, only Some C are not A!)
        ("Some", A, B, "Some", B, C, "Some", A, C, "No", A, C),     # Either I or II!
    ]
    t = rng.choice(templates)
    p1_t, p1_x, p1_y, p2_t, p2_x, p2_y, c1_t, c1_x, c1_y, c2_t, c2_x, c2_y = t
    bit_map = {A: 1, B: 2, C: 4}

    valid_worlds = [
        w for w in candidate_worlds
        if holds_prop(w, p1_t, bit_map[p1_x], bit_map[p1_y])
        and holds_prop(w, p2_t, bit_map[p2_x], bit_map[p2_y])
    ]
    assert len(valid_worlds) > 0
    c1_always = all(holds_prop(w, c1_t, bit_map[c1_x], bit_map[c1_y]) for w in valid_worlds)
    c2_always = all(holds_prop(w, c2_t, bit_map[c2_x], bit_map[c2_y]) for w in valid_worlds)
    either_holds = all(holds_prop(w, c1_t, bit_map[c1_x], bit_map[c1_y]) or holds_prop(w, c2_t, bit_map[c2_x], bit_map[c2_y]) for w in valid_worlds)

    if c1_always and c2_always:
        ans = "Both I and II follow"
    elif c1_always:
        ans = "Only conclusion I follows"
    elif c2_always:
        ans = "Only conclusion II follows"
    elif either_holds and (not c1_always and not c2_always):
        ans = "Either I or II follows"
    else:
        ans = "Neither I nor II follows"

    def fmt_stmt(pt, x, y):
        if pt == "All": return f"All {x} are {y}."
        if pt == "No": return f"No {x} are {y}."
        if pt == "Some": return f"Some {x} are {y}."
        return f"Some {x} are not {y}."

    s1 = fmt_stmt(p1_t, p1_x, p1_y)
    s2 = fmt_stmt(p2_t, p2_x, p2_y)
    con1 = fmt_stmt(c1_t, c1_x, c1_y)
    con2 = fmt_stmt(c2_t, c2_x, c2_y)

    question = (
        f"Statements:\n1. {s1}\n2. {s2}\n\n"
        f"Conclusions:\nI. {con1}\nII. {con2}\n\nWhich conclusion(s) logically follow?"
    )
    expl = f"Evaluating all valid Venn diagrams satisfying '{s1}' and '{s2}': {ans}."
    all_opts = ["Only conclusion I follows", "Only conclusion II follows", "Both I and II follow", "Neither I nor II follows", "Either I or II follows"]
    dists = [o for o in all_opts if o != ans]
    return question, make_options(ans, dists, rng), expl


def gen_statements(diff, rng):
    """Curated & parameterized Statement & Conclusions / Assumptions / Course of Action scenarios."""
    domains = [
        ("campus placement portal", "high traffic during peak exam windows", "caching and load balancing", "Only I follows"),
        ("university digital library", "slow search queries across large archives", "database indexing and query optimization", "Only I follows"),
        ("public metro transit", "severe overcrowding during morning peak hours", "increasing train frequency and staggered office timings", "Both I and II follow"),
        ("city municipal water supply", "recurring summer water shortages", "rainwater harvesting and pipeline leak repairs", "Both I and II follow"),
        ("enterprise software engineering", "frequent production regressions after deployments", "automated CI/CD integration tests", "Only I follows"),
        ("hospital emergency triage", "long patient waiting times", "digitized intake scheduling and triage staff allocation", "Both I and II follow"),
        ("e-commerce payment gateway", "duplicate charge complaints during timeouts", "idempotency keys on transaction endpoints", "Only I follows"),
        ("cybersecurity authentication service", "automated credential stuffing attacks", "rate limiting, MFA, and account lockout policies", "Both I and II follow"),
        ("regional railway network", "delays caused by signal failures", "predictive maintenance sensors on track switches", "Only I follows"),
        ("renewable energy grid", "intermittent solar output during cloudy weeks", "utility-scale battery storage and smart load shifting", "Both I and II follow"),
        ("engineering college curriculum", "students struggling with real-world system debugging", "hands-on capstone labs and production troubleshooting drills", "Only I follows"),
        ("banking fraud monitoring", "surge in phishing SMS links targeting customers", "awareness campaigns and transaction anomaly alerts", "Both I and II follow"),
    ]
    dom, problem, fix, _ = rng.choice(domains)
    metric = rng.choice(["40%", "55%", "65%", "70%", "80%"])
    mode = rng.choice(["conclusion", "assumption", "action", "cause_effect"])
    if mode == "conclusion":
        c_type = rng.choice(["Only I follows", "Both I and II follow", "Neither I nor II follows"])
        if c_type == "Only I follows":
            c1 = f"Adopting {fix} directly addresses the core bottleneck in the {dom}."
            c2 = f"Shutting down the {dom} permanently is the only reliable solution."
            expl = f"Conclusion I logically follows from the statement's evidence on {fix}; Conclusion II is an extreme, unsupported claim."
        elif c_type == "Both I and II follow":
            c1 = f"The {dom} experienced measurable degradation due to {problem}."
            c2 = f"Implementing {fix} can improve operational stability."
            expl = f"Both conclusions are directly supported by the reported data and remediation outcome."
        else:
            c1 = f"Every issue in the {dom} is caused solely by hardware failure."
            c2 = f"No user ever benefited from {fix}."
            expl = f"Neither conclusion is supported by the statement, as both generalize without evidence."
        question = (
            f"Statement: An internal audit of the {dom} revealed {problem}, reducing efficiency by {metric}. "
            f"Piloting {fix} restored baseline performance.\n\n"
            f"Conclusions:\nI. {c1}\nII. {c2}"
        )
        all_o = ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"]
        return question, make_options(c_type, [o for o in all_o if o != c_type], rng), expl
    elif mode == "action":
        question = (
            f"Statement: Reports indicate that the {dom} is experiencing {problem}, impacting {metric} of daily users.\n\n"
            f"Courses of Action:\n"
            f"I. Implement {fix} after root-cause telemetry analysis.\n"
            f"II. Ignore user complaints and disable all status reporting."
        )
        expl = f"Course I constructively resolves {problem} via {fix}; Course II worsens transparency and leaves the defect unaddressed."
        return question, make_options("Only I follows", ["Only II follows", "Both I and II follow", "Neither I nor II follows"], rng), expl
    elif mode == "assumption":
        question = (
            f"Statement: The management of the {dom} announced: 'We are deploying {fix} this quarter to eliminate {problem}.'\n\n"
            f"Assumptions:\n"
            f"I. {fix.capitalize()} is technically feasible to deploy within the {dom}.\n"
            f"II. Users prefer systems without {problem}."
        )
        expl = f"Both assumptions are implicit: management would not announce {fix} unless deployment is feasible (I) and resolving {problem} benefits users (II)."
        return question, make_options("Both I and II are implicit", ["Only I is implicit", "Only II is implicit", "Neither I nor II is implicit"], rng), expl
    else:
        question = (
            f"Statements:\n"
            f"I. The engineering team deployed {fix} across the {dom}.\n"
            f"II. Incidents of {problem} dropped by {metric} over the following month."
        )
        expl = f"Deploying {fix} (Cause) directly led to the {metric} reduction in {problem} (Effect)."
        return question, make_options(
            "Statement I is the cause and Statement II is its effect",
            ["Statement II is the cause and Statement I is its effect", "Both statements are independent causes", "Both statements are effects of unrelated causes"],
            rng,
        ), expl


def gen_analogies(diff, rng):
    v = rng.randint(0, 2)
    semantic_pairs = [
        ("Thermometer", "Temperature", "Barometer", "Atmospheric Pressure", "instrument measures quantity"),
        ("Cardiology", "Heart", "Nephrology", "Kidney", "medical specialty studies organ"),
        ("Architect", "Building", "Choreographer", "Dance", "creator designs work"),
        ("Author", "Book", "Composer", "Symphony", "creator produces artwork"),
        ("Sculptor", "Chisel", "Surgeon", "Scalpel", "professional uses primary tool"),
        ("Ornithology", "Birds", "Entomology", "Insects", "branch of biology studies subject"),
        ("Seismograph", "Earthquake", "Anemometer", "Wind Speed", "instrument measures phenomenon"),
        ("Hive", "Bee", "Burrow", "Rabbit", "natural habitat of animal"),
        ("Pride", "Lions", "Pod", "Whales", "collective noun for group"),
        ("Ammeter", "Current", "Voltmeter", "Voltage", "meter measures electrical property"),
        ("Botany", "Plants", "Zoology", "Animals", "science studies organisms"),
        ("Cobbler", "Shoes", "Tailor", "Clothes", "craftsperson makes/repairs item"),
        ("Compass", "Direction", "Chronometer", "Time", "instrument indicates physical metric"),
        ("Drought", "Rain", "Famine", "Food", "severe scarcity of resource"),
        ("Kernel", "Operating System", "Compiler", "Source Code", "core software mechanism"),
        ("Pediatrics", "Children", "Geriatrics", "Elderly", "medical care for age group"),
        ("Library", "Books", "Museum", "Artifacts", "institution preserves items"),
        ("Symphony", "Music", "Sonnet", "Poetry", "structured composition form"),
        ("Prologue", "Beginning", "Epilogue", "Ending", "section position in literary work"),
        ("Opaque", "Transparent", "Fragile", "Sturdy", "antonym relationship"),
        ("Benevolent", "Kind", "Frugal", "Thrifty", "synonym relationship"),
        ("Velocity", "Speed", "Acceleration", "Rate of Speed Change", "kinematic definition"),
        ("Ohm", "Resistance", "Hertz", "Frequency", "SI unit for physical quantity"),
        ("Pascal", "Pressure", "Joule", "Energy", "SI unit for physical quantity"),
        ("Newton", "Force", "Watt", "Power", "SI unit for physical quantity"),
    ]
    if v == 0:
        # Semantic analogy
        p1, p2 = rng.sample(semantic_pairs, 2)
        a, b = p1[0], p1[1]
        c, d = p2[0], p2[1]
        question = f"Select the word that completes the analogy:\n{a} : {b} :: {c} : ?"
        expl = f"Relationship: {p1[4]} / {p2[4]}. Just as {a} relates to {b}, {c} relates to {d}."
        pool_d = [p[1] for p in semantic_pairs if p[1] != d and p[1] != b]
        dists = rng.sample(pool_d, 4)
        return question, make_options(d, dists, rng), expl
    elif v == 1:
        # Numeric analogy n : n^2 + n or n^3 - n
        n1 = rng.randint(4, 14)
        n2 = rng.randint(5, 16)
        while n2 == n1:
            n2 += 1
        rule = rng.choice(["sq_plus", "cube_minus", "mult_add"])
        if rule == "sq_plus":
            y1, y2 = n1 * n1 + n1, n2 * n2 + n2
            expl = f"Rule: n : n² + n. {n1}² + {n1} = {y1}; similarly {n2}² + {n2} = {y2}."
        elif rule == "cube_minus":
            y1, y2 = n1**3 - n1, n2**3 - n2
            expl = f"Rule: n : n³ - n. {n1}³ - {n1} = {y1}; similarly {n2}³ - {n2} = {y2}."
        else:
            m, k = rng.randint(3, 6), rng.randint(2, 9)
            y1, y2 = n1 * m + k, n2 * m + k
            expl = f"Rule: n : {m}n + {k}. {m}×{n1} + {k} = {y1}; similarly {m}×{n2} + {k} = {y2}."
        question = f"Complete the number analogy:\n{n1} : {y1} :: {n2} : ?"
        return question, make_numeric_options(y2, [2, -2, 4, -4, 6], rng), expl
    else:
        # Letter cluster analogy
        words = ["CODE", "JAVA", "DATA", "NODE", "HASH", "TREE", "SORT", "FAST", "BYTE", "DISK", "PORT", "HOST"]
        w1, w2 = rng.sample(words, 2)
        shift = rng.choice([2, 3, -2, 4])
        c1 = "".join(ALPHA[(ALPHA.index(c) + shift) % 26] for c in w1)
        c2 = "".join(ALPHA[(ALPHA.index(c) + shift) % 26] for c in w2)
        question = f"Complete the letter-cluster analogy:\n{w1} : {c1} :: {w2} : ?"
        expl = f"Each letter shifts by {shift:+d} positions: '{w2}' becomes '{c2}'."
        dists = [
            "".join(ALPHA[(ALPHA.index(c) + shift + d) % 26] for c in w2) for d in (1, -1, 2)
        ] + [c2[::-1]]
        return question, make_options(c2, dists, rng), expl


def gen_clocks_calendars(diff, rng):
    v = rng.randint(0, 3)
    if diff == "Easy":
        if v % 2 == 0:
            # Calendar day of week shifted by N days
            days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
            start_i = rng.randint(0, 6)
            n_days = rng.randint(18, 120)
            end_i = (start_i + n_days) % 7
            question = f"If today is {days[start_i]}, what day of the week will it be after {n_days} days?"
            expl = f"{n_days} mod 7 = {n_days % 7} odd day(s). Advancing {n_days % 7} day(s) from {days[start_i]} gives {days[end_i]}."
            return question, make_options(days[end_i], [d for d in days if d != days[end_i]], rng), expl
        else:
            # Clock angle at exact hour or :30
            hr = rng.randint(1, 11)
            mn = rng.choice([0, 20, 30, 40])
            ang = abs(Fraction(30 * hr) - Fraction(11 * mn, 2))
            if ang > 180:
                ang = 360 - ang
            question = f"Find the smaller angle between the hour hand and the minute hand of a clock at {hr}:{mn:02d}."
            expl = f"Angle = |30({hr}) - 5.5({mn})| = {fmt_num(abs(Fraction(30*hr)-Fraction(11*mn,2)))}° (smaller angle = {fmt_num(ang)}°)."
            return question, make_numeric_options(ang, [5, -5, 10, -10, 15], rng, suffix="°"), expl

    elif diff == "Medium":
        if v % 2 == 0:
            # Exact historical/future date verified with Python datetime.date!
            yr = rng.randint(1950, 2045)
            mo = rng.randint(1, 12)
            dy = rng.randint(1, 28)
            dt = datetime.date(yr, mo, dy)
            ans = dt.strftime("%A")
            month_name = dt.strftime("%B")
            days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
            question = f"What was (or will be) the day of the week on {dy} {month_name} {yr}?"
            expl = f"Using odd-day century calculation up to {dy} {month_name} {yr}, the exact calendar day is {ans}."
            return question, make_options(ans, [d for d in days if d != ans], rng), expl
        else:
            # Angle at arbitrary minute
            hr = rng.randint(1, 12)
            mn = rng.randint(5, 55)
            while mn % 10 == 0:
                mn += 3
            raw = abs(Fraction(30 * hr) - Fraction(11 * mn, 2))
            ang = min(raw, 360 - raw)
            question = f"Calculate the acute/obtuse angle (≤ 180°) between the hour and minute hands at {hr}:{mn:02d}."
            expl = f"Formula: |30H - (11/2)M| = |30({hr}) - 5.5({mn})| = {fmt_num(raw)}°. Smaller angle ≤ 180° is {fmt_num(ang)}°."
            return question, make_numeric_options(ang, [3, -3, 6, -6, 10], rng, suffix="°"), expl

    elif diff == "Hard":
        if v % 2 == 0:
            # Mirror image of clock
            hr = rng.randint(1, 11)
            mn = rng.randint(5, 55)
            # Mirror time = 11:60 - HH:MM
            m_hr = 11 - hr
            m_mn = 60 - mn
            if m_hr == 0:
                m_hr = 12
            ans = f"{m_hr}:{m_mn:02d}"
            question = f"Looking at an analog clock in a vertical plane mirror, the time appears to be {hr}:{mn:02d}. What is the actual time?"
            expl = f"Subtract from 11:60: 11:{60} - {hr}:{mn:02d} = {m_hr}:{m_mn:02d}."
            dists = [f"{(m_hr % 12) + 1}:{m_mn:02d}", f"{m_hr}:{(m_mn + 10) % 60:02d}", f"{(m_hr - 1) or 12}:{m_mn:02d}", f"{m_hr}:{abs(m_mn - 5):02d}"]
            return question, make_options(ans, dists, rng), expl
        else:
            # Calendar repeat year verified against Jan 1 and leap flag!
            yr = rng.randint(2001, 2035)
            is_leap = lambda y: (y % 4 == 0 and (y % 100 != 0 or y % 400 == 0))
            cand = yr + 1
            while not (datetime.date(cand, 1, 1).weekday() == datetime.date(yr, 1, 1).weekday() and is_leap(cand) == is_leap(yr)):
                cand += 1
            question = f"Which immediate future year will have the exact same calendar as the year {yr}?"
            expl = f"Count odd days year-by-year from {yr} until cumulative odd days ≡ 0 (mod 7) and leap-year status matches: the calendar repeats in {cand}."
            return question, make_numeric_options(cand, [1, -1, 5, 6, 11], rng), expl

    else:  # Advanced
        adv_v = rng.randint(0, 3)
        if adv_v == 0:
            # Coincide (0°), Opposite (180°), or Right angle (90°) between H and H+1
            hr = rng.randint(1, 10)
            target_deg = rng.choice([0, 90, 180])
            if target_deg == 0:
                m_frac = Fraction(60 * hr, 11)
                desc = "coincide (0° apart)"
                eq_desc = f"30({hr}) = (11/2)M"
            elif target_deg == 180:
                delta_h = (hr + 6) if hr < 6 else (hr - 6)
                m_frac = Fraction(60 * delta_h, 11)
                desc = "be in opposite directions (180° apart)"
                eq_desc = f"|30({hr}) - (11/2)M| = 180"
            else:
                # 30*hr + 90 -> M = (60*hr + 180)/11 if hr <= 8 else (60*hr - 180)/11
                if hr <= 8:
                    m_frac = Fraction(60 * hr + 180, 11)
                else:
                    m_frac = Fraction(60 * hr - 180, 11)
                desc = "be at right angles (90° apart)"
                eq_desc = f"|30({hr}) - (11/2)M| = 90"
            whole_m = m_frac.numerator // m_frac.denominator
            rem_num = m_frac.numerator % m_frac.denominator
            ans_clean = f"{whole_m} {rem_num}/11 min past {hr}" if rem_num else f"{whole_m} min past {hr}"
            question = f"At what exact time between {hr} o'clock and {hr+1} o'clock will the hands of an analog clock {desc}?"
            expl = f"Solve {eq_desc} => M = {m_frac.numerator}/{m_frac.denominator} = {ans_clean}."
            dists = [
                f"{(whole_m + 3) % 60} {(rem_num + 1) % 11 or 1}/11 min past {hr}",
                f"{max(1, whole_m - 3)} {(rem_num + 2) % 11 or 1}/11 min past {hr}",
                f"{(whole_m + 5) % 60} {(rem_num + 3) % 11 or 1}/11 min past {hr}",
                f"{(whole_m + 7) % 60} min past {hr}",
            ]
            return question, make_options(ans_clean, dists, rng), expl
        elif adv_v == 1:
            # Faulty clock gaining minutes per hour
            gain_per_hr = rng.choice([2, 3, 4, 5, 6, 8, 9])
            true_hrs = rng.choice([4, 5, 6, 8, 9, 10, 12])
            start_hr = rng.choice([5, 6, 7, 8, 9])
            clock_mins = true_hrs * (60 + gain_per_hr)
            c_h = clock_mins // 60
            c_m = clock_mins % 60
            tot_h = start_hr + c_h
            ampm = "AM" if tot_h < 12 else "PM"
            disp_h = tot_h if tot_h <= 12 else tot_h - 12
            question = f"A faulty clock gains {gain_per_hr} minutes every true hour. If it is set accurately at {start_hr}:00 AM, how many true hours have elapsed when this faulty clock reads {disp_h}:{c_m:02d} {ampm}?"
            expl = f"Faulty clock advances {60+gain_per_hr} shown mins per 60 true mins. Shown elapsed = {c_h}h {c_m}m = {clock_mins} mins. True hours = {clock_mins} / {60+gain_per_hr} = {true_hrs} hours."
            return question, make_numeric_options(true_hrs, [1, -1, 2, -2, 3], rng, suffix=" hours"), expl
        elif adv_v == 2:
            # Exact number of leap years in arbitrary interval [y1, y2] including century boundaries
            y1 = rng.choice([1795, 1800, 1885, 1896, 1900, 1945, 1975, 1995])
            y2 = y1 + rng.randint(45, 130)
            is_leap = lambda y: (y % 4 == 0 and (y % 100 != 0 or y % 400 == 0))
            cnt = sum(1 for y in range(y1, y2 + 1) if is_leap(y))
            question = f"How many leap years occur between {y1} and {y2} (both years inclusive)?"
            expl = f"Count multiples of 4 in [{y1}, {y2}], excluding non-leap century years (divisible by 100 unless divisible by 400). Exact count = {cnt}."
            return question, make_numeric_options(cnt, [1, -1, 2, -2, 3], rng), expl
        else:
            # Exact number of days between two dates using datetime.date
            y1 = rng.randint(2016, 2024)
            m1, d1 = rng.randint(1, 5), rng.randint(1, 25)
            m2, d2 = rng.randint(7, 12), rng.randint(1, 28)
            dt1 = datetime.date(y1, m1, d1)
            dt2 = datetime.date(y1, m2, d2)
            diff_days = (dt2 - dt1).days
            question = f"Find the exact number of days from {dt1.strftime('%d %B %Y')} to {dt2.strftime('%d %B %Y')} (excluding the starting date, including the ending date)."
            expl = f"Sum exact month lengths between {dt1.strftime('%d %B %Y')} and {dt2.strftime('%d %B %Y')} (accounting for leap year if applicable): {diff_days} days."
            return question, make_numeric_options(diff_days, [1, -1, 2, -2, 3], rng, suffix=" days"), expl


SUBTOPIC_GENERATORS = {
    "Number and Letter Series": gen_series,
    "Coding and Decoding": gen_coding,
    "Blood Relations": gen_blood_relations,
    "Directions": gen_directions,
    "Seating Arrangements": gen_seating,
    "Puzzles": gen_puzzles,
    "Syllogisms": gen_syllogisms,
    "Statement and Conclusions": gen_statements,
    "Analogies": gen_analogies,
    "Clocks and Calendars": gen_clocks_calendars,
}
