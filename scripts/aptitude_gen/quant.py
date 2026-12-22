# -*- coding: utf-8 -*-
"""
Quantitative Aptitude verified question generators (14 subtopics).
Every answer and step-by-step explanation is computed programmatically using exact arithmetic.
"""
import math
from fractions import Fraction
from common import (
    fmt_num, make_options, make_numeric_options,
    NAMES_ALL, NAMES_M, NAMES_F, CITIES, COMPANIES, PRODUCTS,
)


def gen_number_systems(diff, rng):
    v = rng.randint(0, 3)
    if diff == "Easy":
        if v == 0:
            # Divisibility / Remainder
            d = rng.choice([7, 8, 9, 11, 12, 13])
            q = rng.randint(15, 45)
            r = rng.randint(2, d - 1)
            n = d * q + r
            d2 = rng.choice([x for x in [3, 4, 5, 6] if d % x == 0] or [d])
            if d % d2 == 0 and d2 < d:
                ans = r % d2
                question = f"A number when divided by {d} leaves a remainder of {r}. What remainder will it leave when divided by {d2}?"
                expl = f"Since {d} is divisible by {d2}, the remainder when divided by {d2} equals the remainder of {r} divided by {d2}. {r} = {d2}*{r // d2} + {ans}, so remainder is {ans}."
                res = make_numeric_options(ans, [1, 2, -1, 3], rng)
            else:
                ans = n
                question = f"When a number is divided by {d}, the quotient is {q} and the remainder is {r}. Find the number."
                expl = f"Dividend = Divisor * Quotient + Remainder = {d} * {q} + {r} = {d*q} + {r} = {ans}."
                res = make_numeric_options(ans, [d, -d, r, -r, 10, -10], rng)
            return question, res, expl
        elif v == 1:
            # Unit digit of product
            a = rng.randint(112, 998)
            b = rng.randint(113, 997)
            c = rng.randint(114, 999)
            d = rng.randint(116, 994)
            u = (a * b * c * d) % 10
            question = f"Find the unit digit in the product ({a} × {b} × {c} × {d})."
            expl = f"Multiply only unit digits: ({a%10} × {b%10}) mod 10 = {(a*b)%10}; × {c%10} mod 10 = {(a*b*c)%10}; × {d%10} mod 10 = {u}."
            res = make_numeric_options(u, [1, 2, -1, 3, 4, -2], rng)
            return question, res, expl
        elif v == 2:
            # LCM / HCF product identity
            hcf = rng.choice([6, 8, 9, 12, 14, 15, 18])
            m1, m2 = rng.choice([(3, 5), (4, 7), (5, 8), (3, 7), (5, 9), (7, 11)])
            n1, n2 = hcf * m1, hcf * m2
            lcm = (n1 * n2) // hcf
            question = f"The HCF of two numbers is {hcf} and their LCM is {lcm}. If one of the numbers is {n1}, find the other number."
            expl = f"Using HCF × LCM = Product of numbers: Second number = ({hcf} × {lcm}) / {n1} = {n2}."
            res = make_numeric_options(n2, [hcf, -hcf, 12, -12, 24], rng)
            return question, res, expl
        else:
            # Sum of first n natural / odd / even numbers
            n = rng.randint(25, 80)
            kind = rng.choice(["natural", "odd", "even"])
            if kind == "natural":
                ans = n * (n + 1) // 2
                question = f"Calculate the sum of the first {n} natural numbers."
                expl = f"Sum = n(n + 1)/2 = {n} × {n + 1} / 2 = {ans}."
            elif kind == "odd":
                ans = n * n
                question = f"What is the sum of the first {n} positive odd numbers?"
                expl = f"The sum of the first n positive odd numbers equals n². Therefore, {n}² = {ans}."
            else:
                ans = n * (n + 1)
                question = f"What is the sum of the first {n} positive even numbers?"
                expl = f"Sum of first n even numbers = n(n + 1) = {n} × {n + 1} = {ans}."
            res = make_numeric_options(ans, [n, -n, 2*n, -2*n, 50], rng)
            return question, res, expl

    elif diff == "Medium":
        if v == 0:
            # Cyclicity of unit digit
            base = rng.choice([2, 3, 7, 8]) + 10 * rng.randint(12, 85)
            exp = rng.randint(35, 195)
            ans = pow(base, exp, 10)
            question = f"What is the unit digit of {base}^{exp}?"
            rem = exp % 4 or 4
            expl = f"Unit digit of {base} is {base%10}, which has cyclicity 4. Remainder when {exp} is divided by 4 is {exp%4} (use power {rem}). ({base%10})^{rem} ends in {ans}."
            res = make_numeric_options(ans, [1, 2, 3, -1, 4, -2], rng)
            return question, res, expl
        elif v == 1:
            # Traffic lights / bells ringing together
            a, b, c = rng.choice([(12, 15, 18), (15, 20, 25), (18, 24, 36), (20, 30, 45), (16, 24, 32), (10, 15, 25), (14, 21, 28)])
            l = math.lcm(a, b, c)
            hours = rng.choice([2, 3, 4, 5, 6])
            total_sec = hours * 3600
            times = (total_sec // l) + 1
            question = f"Three automated bells toll at intervals of {a}, {b}, and {c} seconds respectively. If they start tolling together, how many times will they toll together in {hours} hours (including the start)?"
            expl = f"LCM({a}, {b}, {c}) = {l} seconds. Total seconds in {hours} hours = {total_sec}. Count = ({total_sec} // {l}) + 1 = {times}."
            res = make_numeric_options(times, [1, -1, 2, -2, 5], rng)
            return question, res, expl
        elif v == 2:
            # Largest number dividing X, Y, Z leaving same or specific remainders
            h = rng.choice([12, 14, 16, 18, 21, 24, 28, 35])
            m1, m2, m3 = rng.sample(range(3, 15), 3)
            r1, r2, r3 = rng.randint(2, h - 1), rng.randint(2, h - 1), rng.randint(2, h - 1)
            n1, n2, n3 = h * m1 + r1, h * m2 + r2, h * m3 + r3
            ans = math.gcd(n1 - r1, math.gcd(n2 - r2, n3 - r3))
            question = f"Find the greatest number that divides {n1}, {n2}, and {n3} leaving remainders {r1}, {r2}, and {r3} respectively."
            expl = f"Subtract remainders: {n1}-{r1}={n1-r1}, {n2}-{r2}={n2-r2}, {n3}-{r3}={n3-r3}. HCF({n1-r1}, {n2-r2}, {n3-r3}) = {ans}."
            res = make_numeric_options(ans, [2, -2, 4, -4, 6], rng)
            return question, res, expl
        else:
            # Count of divisors
            p1, p2, p3 = rng.sample([2, 3, 5, 7, 11], 3)
            e1, e2, e3 = rng.randint(1, 3), rng.randint(1, 2), rng.randint(1, 2)
            num = (p1 ** e1) * (p2 ** e2) * (p3 ** e3)
            ans = (e1 + 1) * (e2 + 1) * (e3 + 1)
            question = f"How many positive factors (divisors) does the number {num} have?"
            expl = f"Prime factorization: {num} = {p1}^{e1} × {p2}^{e2} × {p3}^{e3}. Total factors = ({e1}+1)({e2}+1)({e3}+1) = {ans}."
            res = make_numeric_options(ans, [2, -2, 4, 6, -4], rng)
            return question, res, expl

    elif diff == "Hard":
        if v == 0:
            # Trailing zeros in N!
            n = rng.randint(120, 650)
            zeros = 0
            k = 5
            steps = []
            while k <= n:
                q = n // k
                zeros += q
                steps.append(f"floor({n}/{k})={q}")
                k *= 5
            question = f"Find the number of trailing zeros at the end of {n}! ({n} factorial)."
            expl = f"Count powers of 5 in {n}!: " + " + ".join(steps) + f" = {zeros}."
            res = make_numeric_options(zeros, [2, -2, 4, -4, 5, 10], rng)
            return question, res, expl
        elif v == 1:
            # Remainder of a^b mod c
            a = rng.randint(17, 65)
            c = rng.choice([7, 9, 11, 13, 17, 19])
            while math.gcd(a, c) != 1:
                a += 1
            b = rng.randint(45, 250)
            ans = pow(a, b, c)
            question = f"What is the remainder when {a}^{b} is divided by {c}?"
            expl = f"Using modular exponentiation and Fermat's Little Theorem ({a}^({c-1}) ≡ 1 mod {c}): {b} = ({c-1})*{b//(c-1)} + {b%(c-1)}. Remainder = ({a % c})^{b % (c-1)} mod {c} = {ans}."
            res = make_numeric_options(ans, [1, 2, -1, 3, 4], rng)
            return question, res, expl
        elif v == 2:
            # Highest power of prime p in N!
            p = rng.choice([3, 5, 7, 11])
            n = rng.randint(90, 420)
            cnt = 0
            k = p
            parts = []
            while k <= n:
                q = n // k
                cnt += q
                parts.append(f"{q}")
                k *= p
            question = f"Find the highest power of {p} that divides {n}! completely."
            expl = f"Legendre's formula for prime {p}: sum of floor({n}/{p}^k) = " + " + ".join(parts) + f" = {cnt}."
            res = make_numeric_options(cnt, [2, -2, 3, -3, 5], rng)
            return question, res, expl
        else:
            # Remainder when divided by composite via two congruences
            m1 = rng.choice([5, 7, 8, 9])
            m2 = rng.choice([x for x in [7, 9, 11, 13] if math.gcd(x, m1) == 1])
            mod = m1 * m2
            target = rng.randint(10, mod - 1)
            r1, r2 = target % m1, target % m2
            question = f"Find the smallest positive integer that leaves a remainder of {r1} when divided by {m1}, and a remainder of {r2} when divided by {m2}."
            expl = f"Checking numbers of form {m2}k + {r2} for remainder {r1} mod {m1}: x ≡ {r1} (mod {m1}) and x ≡ {r2} (mod {m2}) gives smallest positive solution x = {target}."
            res = make_numeric_options(target, [m1, -m1, m2, -m2, 3], rng)
            return question, res, expl

    else:  # Advanced
        if v == 0:
            # Euler totient / Fermat remainder on tower or large exponent mod composite
            m = rng.choice([15, 21, 35, 33, 55, 77])
            a = rng.randint(13, 49)
            while math.gcd(a, m) != 1:
                a += 1
            b = rng.randint(120, 480)
            ans = pow(a, b, m)
            question = f"Determine the remainder when {a}^{b} is divided by {m}."
            expl = f"Since gcd({a}, {m}) = 1, apply Euler's Theorem modulo {m} and Chinese Remainder Theorem across the coprime prime factors of {m} to compute {a}^{b} ≡ {ans} (mod {m})."
            res = make_numeric_options(ans, [2, -2, 3, -3, 5, 7], rng)
            return question, res, expl
        elif v == 1:
            # Sum of all factors of N
            p1, p2 = rng.sample([2, 3, 5, 7], 2)
            e1 = rng.randint(2, 4)
            e2 = rng.randint(1, 3)
            n = (p1 ** e1) * (p2 ** e2)
            s = ((p1 ** (e1 + 1) - 1) // (p1 - 1)) * ((p2 ** (e2 + 1) - 1) // (p2 - 1))
            question = f"Compute the sum of all positive divisors (including 1 and the number itself) of {n}."
            expl = f"Factorize {n} = {p1}^{e1} × {p2}^{e2}. Sum of divisors = [(p1^(e1+1)-1)/(p1-1)] × [(p2^(e2+1)-1)/(p2-1)] = {((p1**(e1+1)-1)//(p1-1))} × {((p2**(e2+1)-1)//(p2-1))} = {s}."
            res = make_numeric_options(s, [p1*p2, -p1*p2, 20, -20, 40], rng)
            return question, res, expl
        elif v == 2:
            # Last two digits of a^b
            a = rng.choice([13, 17, 23, 27, 33, 37, 43, 47, 53, 67, 73, 87])
            b = rng.randint(41, 165)
            ans = pow(a, b, 100)
            ans_str = f"{ans:02d}"
            question = f"Find the last two digits of {a}^{b}."
            dists = [f"{(ans + d) % 100:02d}" for d in (10, 20, 4, 8, 12) if (ans + d) % 100 != ans]
            expl = f"Compute {a}^{b} mod 100 using modulo 4 and modulo 25 (or Euler's theorem φ(100)=40). {a}^{b} ≡ {ans_str} (mod 100)."
            res = make_options(ans_str, dists, rng)
            return question, res, expl
        else:
            # Trailing zeros of product or N! / M!
            n1 = rng.randint(250, 500)
            n2 = rng.randint(60, 140)
            def tz(x):
                c, k = 0, 5
                while k <= x:
                    c += x // k
                    k *= 5
                return c
            ans = tz(n1) - tz(n2)
            question = f"How many trailing zeros are present in the quotient ({n1}! / {n2}!)?"
            expl = f"Trailing zeros in {n1}! = {tz(n1)}. Trailing zeros in {n2}! = {tz(n2)}. Since division cancels common factors of 10, trailing zeros = {tz(n1)} - {tz(n2)} = {ans}."
            res = make_numeric_options(ans, [2, -2, 4, -4, 5], rng)
            return question, res, expl


def gen_percentages(diff, rng):
    v = rng.randint(0, 3)
    if diff == "Easy":
        if v == 0:
            p = rng.choice([12, 15, 18, 20, 24, 25, 30, 35, 40])
            base = rng.randint(15, 95) * 20
            ans = Fraction(p * base, 100)
            question = f"What is {p}% of {base}?"
            expl = f"({p}/100) × {base} = {fmt_num(ans)}."
            return question, make_numeric_options(ans, [20, -20, 40, -40, 15], rng), expl
        elif v == 1:
            part = rng.randint(18, 95) * 5
            pct = rng.choice([15, 20, 25, 30, 40, 50, 60, 75])
            if (part * 100) % pct != 0:
                part = pct * rng.randint(4, 25)
            whole = (part * 100) // pct
            question = f"{pct}% of a number is {part}. Find the number."
            expl = f"Let number be N. {pct}% of N = {part} => N = ({part} × 100) / {pct} = {whole}."
            return question, make_numeric_options(whole, [25, -25, 50, -50, 100], rng), expl
        elif v == 2:
            a = rng.randint(40, 250) * 4
            b = a + rng.choice([10, 20, 25, 40, 50, 60]) * (a // 100)
            pct = Fraction((b - a) * 100, a)
            name = rng.choice(NAMES_ALL)
            question = f"{name}'s monthly savings increased from ₹{a} to ₹{b}. What is the percentage increase?"
            expl = f"Increase = {b} - {a} = {b - a}. Percentage increase = ({b - a}/{a}) × 100 = {fmt_num(pct)}%."
            return question, make_numeric_options(pct, [2, -2, 5, -5, 10], rng, suffix="%"), expl
        else:
            sal = rng.randint(25, 90) * 1000
            rent = rng.choice([20, 25, 30])
            food = rng.choice([15, 20, 25])
            rem_pct = 100 - rent - food
            ans = (sal * rem_pct) // 100
            name = rng.choice(NAMES_ALL)
            question = f"{name} earns ₹{sal} per month. They spend {rent}% on rent and {food}% on food, and save the rest. How much do they save monthly?"
            expl = f"Remaining percentage = 100% - ({rent}% + {food}%) = {rem_pct}%. Savings = {rem_pct}% of ₹{sal} = ₹{ans}."
            return question, make_numeric_options(ans, [500, -500, 1000, -1000, 2000], rng, prefix="₹"), expl

    elif diff == "Medium":
        if v == 0:
            x = rng.choice([10, 15, 20, 25, 30, 40])
            y = rng.choice([10, 12, 15, 20, 25])
            net = x - y - Fraction(x * y, 100)
            sign_word = "increase" if net >= 0 else "decrease"
            ans_abs = abs(net)
            question = f"The price of a commodity is first increased by {x}% and then decreased by {y}%. Find the net percentage {sign_word} in its price."
            expl = f"Using successive change formula: {x} - {y} - ({x}×{y})/100 = {fmt_num(net)}%. Thus a {fmt_num(ans_abs)}% {sign_word}."
            return question, make_numeric_options(ans_abs, [1, 2, 3, 5, -1], rng, suffix=f"% {sign_word}"), expl
        elif v == 1:
            inc = rng.choice([10, 20, 25, 50, 60])
            dec = Fraction(inc * 100, 100 + inc)
            question = f"If the price of sugar increases by {inc}%, by what percentage must a household reduce its consumption so that expenditure remains unchanged?"
            expl = f"Required reduction = [r / (100 + r)] × 100 = ({inc} / {100 + inc}) × 100 = {fmt_num(dec)}%."
            dists = [Fraction(inc, 1), Fraction(inc * 100, 100 - inc) if inc < 100 else Fraction(inc + 5, 1), dec + 4, dec - 3]
            return question, make_options(f"{fmt_num(dec)}%", [f"{fmt_num(d)}%" for d in dists if d > 0], rng), expl
        elif v == 2:
            p1, m1 = rng.choice([(30, 15), (32, 18), (35, 12), (28, 24), (25, 30)])
            p2, m2 = rng.choice([(45, 30), (50, 42), (42, 16), (48, 28), (55, 36)])
            # p1% scores m1 less than pass, p2% scores m2 more than pass -> (p2-p1)% = m1+m2
            diff_p = p2 - p1
            total_m = Fraction((m1 + m2) * 100, diff_p)
            if total_m.denominator != 1:
                m2 += diff_p - ((m1 + m2) % diff_p)
                total_m = (m1 + m2) * 100 // diff_p
            pass_marks = (total_m * p1) // 100 + m1
            question = f"In an examination, a candidate scoring {p1}% fails by {m1} marks, while another candidate scoring {p2}% gets {m2} marks more than the passing marks. Find the maximum marks of the exam."
            expl = f"Difference in percentage = {p2}% - {p1}% = {diff_p}%, which equals {m1} + {m2} = {m1+m2} marks. Maximum marks = ({m1+m2} / {diff_p}) × 100 = {total_m}."
            return question, make_numeric_options(total_m, [50, -50, 100, -100, 20], rng), expl
        else:
            pop = rng.choice([10000, 20000, 25000, 40000, 50000, 80000])
            r1 = rng.choice([5, 10, 12, 15, 20])
            r2 = rng.choice([10, 15, 20, 25])
            city = rng.choice(CITIES)
            new_pop = pop * (100 + r1) * (100 + r2) // 10000
            question = f"The population of a town near {city} is {pop}. It increases by {r1}% in the first year and {r2}% in the second year. What is the population after 2 years?"
            expl = f"Population after 2 years = {pop} × (1 + {r1}/100) × (1 + {r2}/100) = {pop} × {100+r1}/100 × {100+r2}/100 = {new_pop}."
            return question, make_numeric_options(new_pop, [500, -500, 1000, -1000, 1500], rng), expl

    elif diff == "Hard":
        if v == 0:
            # Election with invalid votes & winner % of valid votes
            total_voters = rng.choice([5000, 8000, 10000, 12000, 15000, 20000])
            invalid_p = rng.choice([10, 15, 20])
            win_p = rng.choice([54, 55, 58, 60, 62, 65])
            valid = total_voters * (100 - invalid_p) // 100
            margin = valid * (2 * win_p - 100) // 100
            question = f"In an election between two candidates, {invalid_p}% of the {total_voters} total votes cast were declared invalid. The winning candidate secured {win_p}% of the valid votes. By how many votes did the winner defeat the loser?"
            expl = f"Valid votes = {100-invalid_p}% of {total_voters} = {valid}. Winner gets {win_p}% and loser gets {100-win_p}%, margin = {2*win_p-100}% of {valid} = {margin} votes."
            return question, make_numeric_options(margin, [100, -100, 200, -200, 150], rng), expl
        elif v == 1:
            # Sequential spending of remaining income
            a = rng.choice([10, 20, 25])
            b = rng.choice([20, 25, 30, 40])
            c = rng.choice([10, 20, 25])
            rem_frac = Fraction(100 - a, 100) * Fraction(100 - b, 100) * Fraction(100 - c, 100)
            income = rng.choice([20000, 40000, 50000, 80000, 100000])
            saved = int(income * rem_frac)
            name = rng.choice(NAMES_ALL)
            question = f"{name} spends {a}% of monthly income on house rent, {b}% of the remaining on groceries, and {c}% of the remaining on transport. If ₹{saved} is left, what is the monthly income?"
            expl = f"Remaining fraction = {(100-a)/100} × {(100-b)/100} × {(100-c)/100} = {rem_frac}. Income = {saved} / ({rem_frac}) = ₹{income}."
            return question, make_numeric_options(income, [5000, -5000, 10000, -10000, 2000], rng, prefix="₹"), expl
        elif v == 2:
            # Percentage error in multiplication
            m1, m2 = rng.choice([(3, 5), (4, 5), (5, 3), (5, 4), (2, 3), (3, 4), (3, 8)])
            # Multiplied by m1/m2 instead of m2/m1 -> error % = |m1/m2 - m2/m1| / (m2/m1) * 100
            err = Fraction(abs(m1*m1 - m2*m2) * 100, m2 * m2)
            question = f"A student multiplied a number by {m1}/{m2} instead of {m2}/{m1}. What is the percentage error in the calculation?"
            expl = f"True value = ({m2}/{m1})x, wrong value = ({m1}/{m2})x. Error = |{m1}/{m2} - {m2}/{m1}| / ({m2}/{m1}) × 100 = {fmt_num(err)}%."
            dists = [err + 5, max(Fraction(2, 1), err - 5), Fraction(abs(m1 - m2) * 100, m2), err + 10]
            return question, make_options(f"{fmt_num(err)}%", [f"{fmt_num(d)}%" for d in dists], rng), expl
        else:
            # Fresh vs dried fruit water content
            fresh_water = rng.choice([68, 72, 75, 80])
            dry_water = rng.choice([10, 15, 20, 25])
            fresh_pulp = 100 - fresh_water
            dry_pulp = 100 - dry_water
            fresh_kg = rng.choice([50, 75, 80, 100, 120, 150, 200])
            dry_kg = Fraction(fresh_kg * fresh_pulp, dry_pulp)
            question = f"Fresh grapes contain {fresh_water}% water while dry grapes contain {dry_water}% water. How many kg of dry grapes can be obtained from {fresh_kg} kg of fresh grapes?"
            expl = f"Solid pulp remains constant. Pulp in {fresh_kg} kg fresh = {fresh_pulp}% of {fresh_kg} = {fresh_kg*fresh_pulp/100} kg. Dry grapes have {dry_pulp}% pulp, so dry weight = ({fresh_kg} × {fresh_pulp}) / {dry_pulp} = {fmt_num(dry_kg)} kg."
            return question, make_numeric_options(dry_kg, [5, -5, 10, -10, 15], rng, suffix=" kg"), expl

    else:  # Advanced
        if v == 0:
            # Venn diagram 3-subject or 2-subject failed/passed overlap
            pA = rng.randint(55, 78)
            pB = rng.randint(52, 76)
            fail_both = rng.randint(8, 18)
            passed_both_pct = pA + pB - (100 - fail_both)
            passed_both_count = passed_both_pct * rng.randint(3, 12)
            total_students = (passed_both_count * 100) // passed_both_pct
            question = f"In a placement drive, {pA}% of candidates passed Quantitative Aptitude, {pB}% passed Logical Reasoning, and {fail_both}% failed in both sections. If {passed_both_count} candidates passed both sections, find the total number of candidates."
            expl = f"Percentage passing at least one section = 100% - {fail_both}% = {100-fail_both}%. Using inclusion-exclusion: Passed both % = {pA} + {pB} - {100-fail_both} = {passed_both_pct}%. Total candidates = ({passed_both_count} × 100) / {passed_both_pct} = {total_students}."
            return question, make_numeric_options(total_students, [50, -50, 100, -100, 150], rng), expl
        elif v == 1:
            # Tax rate change keeping net income or tax paid invariant
            tax_inc = rng.choice([15, 19, 20, 21, 24])
            net_dec = rng.choice([1, 2, 3, 4, 6])
            # tax * tax_inc/100 = net * net_dec/100 => tax/net = net_dec / tax_inc => rate = net_dec / (tax_inc + net_dec)
            rate = Fraction(net_dec * 100, tax_inc + net_dec)
            question = f"If the income tax rate increases by {tax_inc}%, a taxpayer's net income reduces by {net_dec}%. Find the original rate of income tax."
            expl = f"Since Tax Paid + Net Income = Gross Income (constant), {tax_inc}% of Tax = {net_dec}% of Net Income. Tax / (Tax + Net) = {net_dec} / ({tax_inc} + {net_dec}) = {net_dec}/{tax_inc+net_dec}. Tax rate = {fmt_num(rate)}%."
            dists = [Fraction(net_dec * 100, tax_inc), rate + 2, max(Fraction(1, 1), rate - 2), rate + 5]
            return question, make_options(f"{fmt_num(rate)}%", [f"{fmt_num(d)}%" for d in dists], rng), expl
        elif v == 2:
            # Commission slab problem
            c1 = rng.choice([4, 5, 6])
            bonus = rng.choice([1, 2, 3])
            thresh = rng.choice([10000, 15000, 20000, 25000])
            sales = thresh + rng.randint(2, 8) * 5000
            remitted = sales - (sales * (c1 + bonus) // 100 - thresh * bonus // 100)
            name = rng.choice(NAMES_ALL)
            question = f"A salesperson {name} gets {c1}% commission on total sales and a bonus of {bonus}% on sales exceeding ₹{thresh}. If {name} deposits ₹{remitted} with the company after deducting earnings, find total sales."
            expl = f"Earnings = {c1+bonus}% of Sales - {bonus}% of ₹{thresh}. Deposited = {100-c1-bonus}% of Sales + ₹{thresh*bonus//100} = ₹{remitted}. Thus {100-c1-bonus}% of Sales = ₹{remitted - thresh*bonus//100}, giving Sales = ₹{sales}."
            return question, make_numeric_options(sales, [2500, -2500, 5000, -5000, 10000], rng, prefix="₹"), expl
        else:
            # Successive percentage change over 3 periods to match target
            r1 = rng.choice([10, 20, 25])
            r2 = rng.choice([10, 15, 20])
            r3 = rng.choice([10, 20, 25])
            base = rng.choice([4000, 5000, 8000, 10000])
            val = Fraction(base * (100 + r1) * (100 - r2) * (100 + r3), 1000000)
            prod = rng.choice(PRODUCTS)
            question = f"The price of an industrial {prod} was ₹{base}. It rose by {r1}% in Q1, fell by {r2}% in Q2, and rose by {r3}% in Q3. Find its price at the end of Q3."
            expl = f"Final price = {base} × (1 + {r1}/100) × (1 - {r2}/100) × (1 + {r3}/100) = ₹{fmt_num(val)}."
            return question, make_numeric_options(val, [100, -100, 250, -250, 500], rng, prefix="₹"), expl


def gen_profit_loss(diff, rng):
    v = rng.randint(0, 3)
    if diff == "Easy":
        if v == 0:
            cp = rng.randint(15, 85) * 20
            pct = rng.choice([10, 15, 20, 25, 30, 40])
            sp = cp * (100 + pct) // 100
            prod = rng.choice(PRODUCTS)
            question = f"A shopkeeper buys a {prod} for ₹{cp} and sells it at a profit of {pct}%. What is the selling price?"
            expl = f"Selling Price = CP × (100 + Profit%)/100 = {cp} × {100+pct}/100 = ₹{sp}."
            return question, make_numeric_options(sp, [20, -20, 50, -50, 100], rng, prefix="₹"), expl
        elif v == 1:
            cp = rng.randint(20, 90) * 10
            loss_p = rng.choice([10, 15, 20, 25])
            sp = cp * (100 - loss_p) // 100
            question = f"An article is sold for ₹{sp} at a loss of {loss_p}%. Find its cost price."
            expl = f"CP = SP × 100 / (100 - {loss_p}) = ({sp} × 100) / {100 - loss_p} = ₹{cp}."
            return question, make_numeric_options(cp, [20, -20, 40, -40, 80], rng, prefix="₹"), expl
        elif v == 2:
            cp = rng.randint(12, 60) * 25
            sp = cp + rng.randint(2, 10) * (cp // 10)
            p_pct = Fraction((sp - cp) * 100, cp)
            question = f"A trader purchases an item for ₹{cp} and sells it for ₹{sp}. Calculate the profit percentage."
            expl = f"Profit = {sp} - {cp} = ₹{sp-cp}. Profit% = ({sp-cp}/{cp}) × 100 = {fmt_num(p_pct)}%."
            return question, make_numeric_options(p_pct, [2, -2, 5, -5, 10], rng, suffix="%"), expl
        else:
            mp = rng.randint(20, 90) * 50
            disc = rng.choice([10, 15, 20, 25, 30])
            sp = mp * (100 - disc) // 100
            question = f"The marked price of a jacket is ₹{mp}. If a festival discount of {disc}% is offered, what is the final selling price?"
            expl = f"Discount = {disc}% of {mp} = ₹{mp*disc//100}. Selling price = {mp} - {mp*disc//100} = ₹{sp}."
            return question, make_numeric_options(sp, [50, -50, 100, -100, 150], rng, prefix="₹"), expl

    elif diff == "Medium":
        if v == 0:
            # CP of N = SP of M
            n, m = rng.choice([(15, 12), (20, 16), (25, 20), (30, 24), (18, 15), (12, 9), (24, 18), (16, 12)])
            gain = Fraction((n - m) * 100, m)
            question = f"If the cost price of {n} pens is equal to the selling price of {m} pens, what is the profit percentage?"
            expl = f"Let CP of 1 pen = ₹1. Then SP of {m} pens = ₹{n} => SP of 1 pen = ₹{n}/{m}. Profit% = [({n}-{m})/{m}] × 100 = {fmt_num(gain)}%."
            return question, make_numeric_options(gain, [2, -2, 5, -5, 10], rng, suffix="%"), expl
        elif v == 1:
            # Same SP, x% profit and x% loss -> loss% = x^2 / 100
            x = rng.choice([10, 12, 15, 20, 25, 30])
            loss = Fraction(x * x, 100)
            sp = rng.randint(12, 50) * 100
            question = f"A dealer sells two {rng.choice(PRODUCTS)}s for ₹{sp} each, gaining {x}% on one and losing {x}% on the other. Find the overall loss percentage."
            expl = f"When two articles have the same SP with equal gain and loss of {x}%, there is always a net loss of (x²/100)% = ({x}²/100)% = {fmt_num(loss)}%."
            dists = [Fraction(0, 1), loss + 2, loss * 2, Fraction(x, 2)]
            return question, make_options(f"{fmt_num(loss)}% loss", [f"{fmt_num(d)}% loss" if d > 0 else "No profit, no loss" for d in dists], rng), expl
        elif v == 2:
            # Successive discounts
            d1 = rng.choice([10, 15, 20, 25])
            d2 = rng.choice([10, 12, 15, 20])
            eq = d1 + d2 - Fraction(d1 * d2, 100)
            question = f"Find the single equivalent discount for two successive discounts of {d1}% and {d2}%."
            expl = f"Equivalent discount = d1 + d2 - (d1×d2)/100 = {d1} + {d2} - ({d1}×{d2})/100 = {fmt_num(eq)}%."
            return question, make_numeric_options(eq, [1, 2, -1, 3, -2], rng, suffix="%"), expl
        else:
            # Markup and discount -> profit%
            markup = rng.choice([20, 25, 30, 40, 50, 60])
            disc = rng.choice([10, 15, 20, 25])
            net = markup - disc - Fraction(markup * disc, 100)
            question = f"A merchant marks goods {markup}% above cost price and allows a {disc}% discount on the marked price. Calculate the net profit percentage."
            expl = f"Let CP = 100. MP = {100+markup}. SP = {100+markup} × (1 - {disc}/100) = {fmt_num(100+net)}. Net profit = {fmt_num(net)}%."
            return question, make_numeric_options(net, [2, -2, 4, -4, 5], rng, suffix="%"), expl

    elif diff == "Hard":
        if v == 0:
            # Dishonest dealer false weight + markup
            w_used = rng.choice([750, 800, 850, 900])
            markup = rng.choice([0, 10, 15, 20])
            gain = Fraction((1000 * (100 + markup) // 100 - w_used) * 100, w_used)
            if markup == 0:
                question = f"A dishonest shopkeeper professes to sell rice at cost price, but uses a weight of {w_used} g instead of 1 kg. Find his actual profit percentage."
                expl = f"True weight = 1000 g, false weight = {w_used} g. Profit% = [(1000 - {w_used}) / {w_used}] × 100 = {fmt_num(gain)}%."
            else:
                question = f"A dishonest trader sells goods at {markup}% profit on cost price and uses a faulty weight of {w_used} g per kg. Find his total profit percentage."
                expl = f"For 1 kg billed, customer pays for {1000*(100+markup)//100} g worth of CP while receiving {w_used} g. Profit% = [({1000*(100+markup)//100} - {w_used}) / {w_used}] × 100 = {fmt_num(gain)}%."
            dists = [gain + 5, max(Fraction(2, 1), gain - 4), Fraction(1000 - w_used, 10) + markup, gain + 8]
            return question, make_options(f"{fmt_num(gain)}%", [f"{fmt_num(d)}%" for d in dists], rng), expl
        elif v == 1:
            # Profit earned at SP1 equals loss at SP2 (or ratio of profit:loss)
            cp = rng.randint(30, 95) * 20
            delta = rng.randint(6, 25) * 20
            sp1 = cp + delta
            sp2 = cp - delta
            target_p = rng.choice([15, 20, 25, 30])
            ans = cp * (100 + target_p) // 100
            question = f"The profit earned by selling an article for ₹{sp1} is equal to the loss incurred when selling it for ₹{sp2}. At what price should it be sold to gain {target_p}%?"
            expl = f"CP = ({sp1} + {sp2}) / 2 = ₹{cp}. Selling price for {target_p}% profit = {cp} × {100+target_p}/100 = ₹{ans}."
            return question, make_numeric_options(ans, [50, -50, 100, -100, 150], rng, prefix="₹"), expl
        elif v == 2:
            # Selling at different profit% with fixed ₹ diff
            p1 = rng.choice([8, 10, 12, 15])
            p2 = p1 + rng.choice([5, 6, 8, 10])
            cp = rng.randint(15, 80) * 50
            diff_rs = cp * (p2 - p1) // 100
            question = f"A bicycle is sold at a profit of {p1}%. Had it been sold for ₹{diff_rs} more, the profit would have been {p2}%. Find the cost price of the bicycle."
            expl = f"({p2}% - {p1}%) of CP = {p2-p1}% of CP = ₹{diff_rs}. Therefore CP = ({diff_rs} × 100) / {p2-p1} = ₹{cp}."
            return question, make_numeric_options(cp, [100, -100, 200, -200, 300], rng, prefix="₹"), expl
        else:
            # Multi-stage chain A -> B -> C
            cp_a = rng.choice([1000, 1500, 2000, 2500, 4000, 5000])
            p1 = rng.choice([10, 15, 20, 25])
            p2 = rng.choice([10, 12, 20, 25])
            c_paid = cp_a * (100 + p1) * (100 + p2) // 10000
            question = f"Manufacturer A sells a device to wholesaler B at {p1}% profit, and B sells it to retailer C at {p2}% profit. If C pays ₹{c_paid}, what was A's cost price?"
            expl = f"Let A's CP = X. X × {100+p1}/100 × {100+p2}/100 = {c_paid} => X = ₹{cp_a}."
            return question, make_numeric_options(cp_a, [100, -100, 250, -250, 500], rng, prefix="₹"), expl

    else:  # Advanced
        if v == 0:
            # CP decreases by p1% and SP decreases by d -> new profit%
            cp = rng.randint(20, 70) * 50
            p_old = rng.choice([10, 20, 25])
            sp_old = cp * (100 + p_old) // 100
            cp_drop = rng.choice([10, 20])
            cp_new = cp * (100 - cp_drop) // 100
            p_new = rng.choice([25, 30, 35, 40])
            sp_new = cp_new * (100 + p_new) // 100
            diff_sp = sp_old - sp_new
            direction = "less" if diff_sp >= 0 else "more"
            question = f"A merchant sells an item at {p_old}% profit. If he had bought it at {cp_drop}% less and sold it for ₹{abs(diff_sp)} {direction}, he would have gained {p_new}%. Find the original cost price."
            expl = f"Let original CP = 100u. Old SP = {100+p_old}u. New CP = {100-cp_drop}u. New SP = {100-cp_drop}u × {100+p_new}/100 = {(100-cp_drop)*(100+p_new)/100}u. Difference = |{100+p_old} - {(100-cp_drop)*(100+p_new)/100}|u = ₹{abs(diff_sp)}, giving original CP = ₹{cp}."
            return question, make_numeric_options(cp, [100, -100, 200, -200, 500], rng, prefix="₹"), expl
        elif v == 1:
            # Profit on part of stock, loss on rest -> overall %
            frac_sold = rng.choice([(1, 3), (1, 4), (2, 5), (3, 4)])
            g1 = rng.choice([12, 15, 20, 24])
            l2 = rng.choice([6, 8, 10, 12])
            overall = Fraction(frac_sold[0] * g1 - (frac_sold[1] - frac_sold[0]) * l2, frac_sold[1])
            word = "profit" if overall >= 0 else "loss"
            question = f"A wholesaler sells {frac_sold[0]}/{frac_sold[1]} of a consignment at {g1}% profit and the remaining at {l2}% loss. Find the net profit or loss percentage on the entire consignment."
            expl = f"Weighted % change = ({frac_sold[0]}/{frac_sold[1]})×(+{g1}%) + ({frac_sold[1]-frac_sold[0]}/{frac_sold[1]})×(-{l2}%) = {fmt_num(overall)}% ({word})."
            dists = [overall + 2, overall - 2, overall + 4, Fraction(g1 - l2, 2)]
            return question, make_options(f"{fmt_num(abs(overall))}% {word}", [f"{fmt_num(abs(d))}% {'profit' if d >= 0 else 'loss'}" for d in dists], rng), expl
        elif v == 2:
            # Buy x for a, sell y for b
            a_qty = rng.choice([5, 6, 8, 10])
            a_rs = rng.choice([10, 12, 15, 20, 24])
            b_qty = rng.choice([4, 5, 6])
            b_rs = rng.choice([12, 15, 18, 20, 25])
            cp1 = Fraction(a_rs, a_qty)
            sp1 = Fraction(b_rs, b_qty)
            if sp1 == cp1:
                b_rs += 2
                sp1 = Fraction(b_rs, b_qty)
            pct = Fraction((sp1 - cp1) * 100, cp1)
            kind = "profit" if pct > 0 else "loss"
            question = f"A vendor buys oranges at {a_qty} for ₹{a_rs} and sells them at {b_qty} for ₹{b_rs}. Find the overall profit or loss percentage."
            expl = f"CP per orange = ₹{a_rs}/{a_qty}. SP per orange = ₹{b_rs}/{b_qty}. Net % = [({sp1} - {cp1}) / {cp1}] × 100 = {fmt_num(pct)}% ({kind})."
            dists = [abs(pct) + 5, max(Fraction(1, 1), abs(pct) - 5), abs(pct) + 10, abs(pct) * 2]
            return question, make_options(f"{fmt_num(abs(pct))}% {kind}", [f"{fmt_num(d)}% {kind}" for d in dists], rng), expl
        else:
            # Free items + discount effective profit/loss
            buy_n = rng.choice([4, 5, 6, 8, 10])
            free_m = rng.choice([1, 2])
            disc = rng.choice([10, 15, 20])
            markup = rng.choice([40, 50, 60, 75, 80])
            # Customer gets (buy_n + free_m) items, pays for buy_n * MP * (1 - disc/100)
            cp_total = (buy_n + free_m) * 100
            sp_total = buy_n * (100 + markup) * (100 - disc) // 100
            pct = Fraction((sp_total - cp_total) * 100, cp_total)
            kind = "profit" if pct >= 0 else "loss"
            question = f"A retailer marks articles {markup}% above CP, gives a {disc}% discount, and offers {free_m} free article(s) on purchasing {buy_n} articles. Find the net profit or loss percentage."
            expl = f"Assume CP = ₹100 per item. Total CP of {buy_n+free_m} items = ₹{cp_total}. MP = ₹{100+markup}, discounted SP = ₹{(100+markup)*(100-disc)/100} paid for {buy_n} items = ₹{sp_total}. Net = {fmt_num(pct)}% ({kind})."
            dists = [abs(pct) + 4, max(Fraction(1, 1), abs(pct) - 4), abs(pct) + 8, abs(pct) + 12]
            return question, make_options(f"{fmt_num(abs(pct))}% {kind}", [f"{fmt_num(d)}% {kind}" for d in dists], rng), expl


def gen_si_ci(diff, rng):
    v = rng.randint(0, 3)
    if diff == "Easy":
        if v == 0:
            p = rng.randint(10, 80) * 500
            r = rng.choice([4, 5, 6, 8, 10, 12])
            t = rng.choice([2, 3, 4, 5])
            si = (p * r * t) // 100
            question = f"Find the simple interest on ₹{p} at {r}% per annum for {t} years."
            expl = f"SI = (P × R × T) / 100 = ({p} × {r} × {t}) / 100 = ₹{si}."
            return question, make_numeric_options(si, [100, -100, 250, -250, 500], rng, prefix="₹"), expl
        elif v == 1:
            p = rng.choice([2000, 4000, 5000, 8000, 10000, 12000])
            r = rng.choice([5, 10, 15, 20])
            t = 2
            amt = p * (100 + r) * (100 + r) // 10000
            ci = amt - p
            question = f"Calculate the compound interest on ₹{p} at {r}% per annum compounded annually for 2 years."
            expl = f"Amount = {p} × (1 + {r}/100)² = ₹{amt}. CI = {amt} - {p} = ₹{ci}."
            return question, make_numeric_options(ci, [50, -50, 100, -100, 200], rng, prefix="₹"), expl
        elif v == 2:
            t = rng.choice([4, 5, 8, 10, 12, 16, 20, 25])
            rate = Fraction(100, t)
            question = f"In how many years will a sum double itself at simple interest, if the rate of interest is {fmt_num(rate)}% per annum?Wait"
            # Let's ask for the rate given years!
            question = f"A sum of money doubles itself in {t} years at simple interest. What is the annual rate of interest?"
            expl = f"If P doubles, SI = P. Using P = (P × R × {t})/100 => R = 100 / {t} = {fmt_num(rate)}%."
            return question, make_numeric_options(rate, [2, -2, 4, -4, 5], rng, suffix="%"), expl
        else:
            p = rng.randint(10, 50) * 400
            r = rng.choice([5, 6, 8, 10, 12])
            t = rng.choice([3, 4, 5])
            amt = p + (p * r * t) // 100
            question = f"What sum of money will amount to ₹{amt} in {t} years at {r}% per annum simple interest?"
            expl = f"Amount = P(1 + RT/100) = P(1 + {r*t}/100) = {amt} => P = ({amt} × 100) / {100 + r*t} = ₹{p}."
            return question, make_numeric_options(p, [200, -200, 400, -400, 800], rng, prefix="₹"), expl

    elif diff == "Medium":
        if v == 0:
            # CI - SI for 2 years = P(r/100)^2
            r = rng.choice([4, 5, 8, 10, 12, 15, 20])
            p = rng.choice([2500, 5000, 10000, 15000, 20000, 25000])
            diff_val = Fraction(p * r * r, 10000)
            question = f"Find the difference between compound interest (compounded annually) and simple interest on ₹{p} at {r}% per annum for 2 years."
            expl = f"For 2 years, CI - SI = P(R/100)² = {p} × ({r}/100)² = ₹{fmt_num(diff_val)}."
            return question, make_numeric_options(diff_val, [10, -10, 20, -20, 50], rng, prefix="₹"), expl
        elif v == 1:
            # Half-yearly compounding
            p = rng.choice([4000, 8000, 10000, 16000, 20000])
            r_ann = rng.choice([8, 10, 12, 16, 20])
            r_half = r_ann // 2
            amt = Fraction(p * ((100 + r_half) ** 2), 10000)
            ci = amt - p
            question = f"Find the compound interest on ₹{p} for 1 year at {r_ann}% per annum compounded half-yearly."
            expl = f"Half-yearly rate = {r_ann}/2 = {r_half}%, periods = 2. Amount = {p} × (1 + {r_half}/100)² = ₹{fmt_num(amt)}. CI = ₹{fmt_num(ci)}."
            return question, make_numeric_options(ci, [20, -20, 40, -40, 80], rng, prefix="₹"), expl
        elif v == 2:
            # Compound doubling/tripling in T years -> k^n times
            t = rng.choice([3, 4, 5, 6, 7])
            mult = rng.choice([2, 3])
            pow_n = rng.choice([2, 3, 4])
            target_mult = mult ** pow_n
            ans_t = t * pow_n
            question = f"A sum placed at compound interest becomes {mult} times itself in {t} years. In how many years will it become {target_mult} times itself at the same rate?"
            expl = f"In CI, growth is multiplicative: ×{mult} every {t} years. Since {target_mult} = {mult}^{pow_n}, time required = {pow_n} × {t} = {ans_t} years."
            return question, make_numeric_options(ans_t, [2, -2, 4, -4, t], rng, suffix=" years"), expl
        else:
            # Rate increase effect on SI
            p = rng.choice([1500, 2400, 3000, 4500, 6000, 8000])
            t = rng.choice([3, 4, 5])
            dr = rng.choice([2, 3, 4, 5])
            extra = (p * t * dr) // 100
            question = f"A sum of ₹{p} was put at simple interest for {t} years. Had it been invested at a {dr}% higher annual rate, it would have fetched ₹{extra} more? Wait—find the extra interest earned."
            # Ask for P given extra!
            question = f"A sum was invested at simple interest for {t} years. Had it been put at a {dr}% higher rate, it would have earned ₹{extra} more interest. Find the principal sum."
            expl = f"Extra interest = (P × ΔR × T) / 100 => {extra} = (P × {dr} × {t}) / 100 => P = ({extra} × 100) / ({dr} × {t}) = ₹{p}."
            return question, make_numeric_options(p, [500, -500, 1000, -1000, 200], rng, prefix="₹"), expl

    elif diff == "Hard":
        if v == 0:
            # CI - SI for 3 years = P(r/100)^2 * (3 + r/100)
            r = rng.choice([5, 10, 20])
            p = rng.choice([8000, 10000, 16000, 20000, 40000])
            diff3 = Fraction(p * r * r * (300 + r), 1000000)
            question = f"Calculate the difference between compound interest and simple interest on ₹{p} at {r}% per annum for 3 years."
            expl = f"For 3 years, CI - SI = P(R/100)²(3 + R/100) = {p} × ({r}/100)² × (3 + {r}/100) = ₹{fmt_num(diff3)}."
            return question, make_numeric_options(diff3, [15, -15, 30, -30, 50], rng, prefix="₹"), expl
        elif v == 1:
            # Find P given CI - SI for 2 years
            r = rng.choice([4, 5, 8, 10, 12, 15, 20])
            p = rng.choice([2500, 4000, 5000, 8000, 10000, 12500, 15000])
            d2 = Fraction(p * r * r, 10000)
            if d2.denominator == 1:
                question = f"The difference between compound interest and simple interest on a sum for 2 years at {r}% per annum is ₹{d2.numerator}. Find the sum."
                expl = f"P(R/100)² = {d2.numerator} => P = {d2.numerator} × 10000 / {r*r} = ₹{p}."
                return question, make_numeric_options(p, [500, -500, 1000, -1000, 2000], rng, prefix="₹"), expl
            else:
                amt2 = p * (100 + r) ** 2 // 10000
                question = f"Find the compound interest on ₹{p} for 2 years at {r}% per annum."
                expl = f"Amount = {p}(1 + {r}/100)² = {amt2}, CI = ₹{amt2-p}."
                return question, make_numeric_options(amt2 - p, [50, -50, 100, -100, 200], rng, prefix="₹"), expl
        elif v == 2:
            # Ratio of amounts in consecutive years gives rate
            p = rng.choice([2000, 4000, 5000, 8000, 10000])
            r = rng.choice([5, 8, 10, 12, 15, 20])
            a2 = Fraction(p * ((100 + r) ** 2), 10000)
            a3 = Fraction(p * ((100 + r) ** 3), 1000000)
            if a2.denominator == 1 and a3.denominator == 1:
                question = f"A sum at compound interest amounts to ₹{a2.numerator} in 2 years and ₹{a3.numerator} in 3 years. Find the annual rate of interest."
                expl = f"1-year interest on ₹{a2.numerator} = {a3.numerator} - {a2.numerator} = {a3.numerator - a2.numerator}. Rate = ({a3.numerator - a2.numerator}/{a2.numerator}) × 100 = {r}%."
                return question, make_numeric_options(r, [1, 2, -1, 3, -2], rng, suffix="%"), expl
            else:
                t1, t2 = 2, 5
                si_rate = rng.choice([5, 8, 10, 12])
                am1 = p + (p * si_rate * t1) // 100
                am2 = p + (p * si_rate * t2) // 100
                question = f"A sum at simple interest amounts to ₹{am1} in {t1} years and ₹{am2} in {t2} years. Find the principal sum."
                expl = f"Interest for {t2-t1} years = {am2} - {am1} = ₹{am2-am1}. Yearly SI = ₹{(am2-am1)//(t2-t1)}. Principal = {am1} - {t1}×{(am2-am1)//(t2-t1)} = ₹{p}."
                return question, make_numeric_options(p, [500, -500, 1000, -1000, 250], rng, prefix="₹"), expl
        else:
            # Split principal into two schemes earning equal SI
            r1, t1 = rng.choice([(4, 5), (6, 4), (5, 6), (8, 3)])
            r2, t2 = rng.choice([(5, 8), (8, 6), (10, 4), (12, 3)])
            p1 = (r2 * t2) * rng.choice([100, 150, 200])
            p2 = (r1 * t1) * (p1 // (r2 * t2))
            total = p1 + p2
            question = f"₹{total} is divided into two parts. The first part is lent at {r1}% SI for {t1} years and the second part at {r2}% SI for {t2} years. If both yield equal simple interest, find the first part."
            expl = f"P1×{r1}×{t1} = P2×{r2}×{t2} => P1 : P2 = {r2*t2} : {r1*t1}. First part = {total} × {r2*t2} / ({r2*t2 + r1*t1}) = ₹{p1}."
            return question, make_numeric_options(p1, [200, -200, 400, -400, 500], rng, prefix="₹"), expl

    else:  # Advanced
        if v == 0:
            # Equal annual installments under CI (2 years)
            r = rng.choice([10, 20, 25, 5])
            inst = rng.choice([1210, 2420, 4840, 1440, 2880, 6250, 4410])
            # Borrowed P = inst/(1+r/100) + inst/(1+r/100)^2
            factor = Fraction(100 + r, 100)
            p_borrowed = Fraction(inst, factor) + Fraction(inst, factor * factor)
            if p_borrowed.denominator != 1:
                k = rng.randint(5, 30)
                base_unit = (100 + r) ** 2
                inst = base_unit * k // math.gcd(base_unit, 10000)
                # Ensure integer P: set inst = (100+r)^2 * m / gcd... simpler: P = k * [100*(100+r) + 10000] / (100+r)^2 * ((100+r)^2)
                m = rng.randint(2, 8)
                inst = ((100 + r) ** 2) * m // 100 if (((100 + r) ** 2) * m) % 100 == 0 else ((100 + r) ** 2) * m
                p_borrowed = Fraction(inst, factor) + Fraction(inst, factor * factor)
            question = f"A loan of ₹{fmt_num(p_borrowed)} is repaid in two equal annual installments at {r}% per annum compound interest. Find the value of each annual installment."
            expl = f"Present worth: I/(1 + {r}/100) + I/(1 + {r}/100)² = {fmt_num(p_borrowed)}. Solving gives each installment I = ₹{inst}."
            return question, make_numeric_options(inst, [100, -100, 200, -200, 400], rng, prefix="₹"), expl
        elif v == 1:
            # Quarterly compounding for 9 months or 1 year
            p = rng.choice([8000, 16000, 32000, 64000])
            r_ann = rng.choice([8, 12, 16, 20])
            rq = r_ann // 4
            periods = 3  # 9 months
            amt = Fraction(p * ((100 + rq) ** periods), 100 ** periods)
            ci = amt - p
            question = f"Find the compound interest on ₹{p} for 9 months at {r_ann}% per annum compounded quarterly."
            expl = f"Quarterly rate = {r_ann}/4 = {rq}%. Number of quarters in 9 months = 3. Amount = {p} × (1 + {rq}/100)³ = ₹{fmt_num(amt)}. CI = ₹{fmt_num(ci)}."
            return question, make_numeric_options(ci, [25, -25, 50, -50, 100], rng, prefix="₹"), expl
        elif v == 2:
            # CI vs SI difference for 2 years across different rates or CI/SI ratio
            r = rng.choice([10, 12, 15, 20, 25])
            p = rng.choice([4000, 6000, 8000, 10000, 12000])
            si2 = (p * r * 2) // 100
            ci2 = Fraction(p * ((100 + r) ** 2), 10000) - p
            question = f"The simple interest on a sum of money for 2 years at a certain rate is ₹{si2}, while the compound interest at the same rate for 2 years is ₹{fmt_num(ci2)}. Find the rate of interest."
            expl = f"SI for 1 year = {si2}/2 = {si2//2}. Extra interest in year 2 = CI - SI = {fmt_num(ci2 - si2)} (which is 1 year's interest on {si2//2}). Rate = ({fmt_num(ci2 - si2)} / {si2//2}) × 100 = {r}%."
            return question, make_numeric_options(r, [2, -2, 4, -4, 5], rng, suffix="%"), expl
        else:
            # Effective annual rate for half-yearly or quarterly
            r = rng.choice([6, 8, 10, 12, 16, 20])
            eff = r + Fraction(r * r, 400)
            question = f"What is the effective annual rate of interest corresponding to a nominal rate of {r}% per annum payable half-yearly?"
            expl = f"Half-yearly rate = {r/2}%. Effective annual rate = {r/2} + {r/2} + ({r/2}×{r/2})/100 = {fmt_num(eff)}%."
            return question, make_numeric_options(eff, [Fraction(1, 4), Fraction(-1, 4), Fraction(1, 2), 1], rng, suffix="%"), expl


def gen_time_work(diff, rng):
    v = rng.randint(0, 3)
    if diff == "Easy":
        if v == 0:
            a = rng.choice([10, 12, 15, 18, 20, 24, 30])
            b = rng.choice([x for x in [12, 15, 20, 30, 40, 60] if x != a])
            comb = Fraction(a * b, a + b)
            n1, n2 = rng.sample(NAMES_ALL, 2)
            question = f"{n1} can complete a task in {a} days and {n2} can complete the same task in {b} days. Working together, in how many days will they finish the task?"
            expl = f"Combined 1-day work = 1/{a} + 1/{b} = ({a+b})/{a*b}. Total days = {a*b}/{a+b} = {fmt_num(comb)} days."
            return question, make_numeric_options(comb, [1, 2, -1, 3, Fraction(1, 2)], rng, suffix=" days"), expl
        elif v == 1:
            a, b = rng.choice([(10, 15), (12, 20), (15, 30), (12, 24), (20, 30), (18, 36)])
            only_b = Fraction(a * b, b - a) if b > a else Fraction(a * b, a - b)
            n1, n2 = rng.sample(NAMES_ALL, 2)
            question = f"{n1} and {n2} together can finish a project in {a} days. {n1} alone can finish it in {b} days. In how many days can {n2} alone finish it?"
            expl = f"{n2}'s 1-day work = 1/{a} - 1/{b} = ({b-a})/({a*b}). Days = {fmt_num(only_b)} days."
            return question, make_numeric_options(only_b, [2, -2, 4, -4, 6], rng, suffix=" days"), expl
        elif v == 2:
            m1 = rng.randint(6, 20)
            d1 = rng.randint(8, 25)
            m2 = rng.choice([d for d in range(4, 30) if (m1 * d1) % d == 0 and d != m1] or [m1 * 2])
            d2 = (m1 * d1) // m2
            question = f"If {m1} workers can build a wall in {d1} days, how many days will {m2} workers take to build the same wall working at the same rate?"
            expl = f"Using M1 × D1 = M2 × D2: {m1} × {d1} = {m2} × D2 => D2 = {d2} days."
            return question, make_numeric_options(d2, [2, -2, 4, -4, 6], rng, suffix=" days"), expl
        else:
            p1 = rng.choice([10, 12, 15, 20])
            p2 = rng.choice([20, 30, 40, 60])
            if p2 <= p1:
                p2 = p1 * 2
            ans = Fraction(p1 * p2, p2 - p1)
            question = f"Pipe A can fill a tank in {p1} hours while a leak at the bottom can empty the full tank in {p2} hours. If both are open, in how many hours will the tank be filled?"
            expl = f"Net fill per hour = 1/{p1} - 1/{p2} = ({p2-p1})/{p1*p2}. Time = {fmt_num(ans)} hours."
            return question, make_numeric_options(ans, [2, -2, 4, -4, 5], rng, suffix=" hours"), expl

    elif diff == "Medium":
        if v == 0:
            # A & B work k days, then A leaves
            a, b = rng.choice([(12, 18), (15, 20), (16, 24), (20, 30), (24, 36)])
            k = rng.randint(2, 5)
            done = Fraction(k, a) + Fraction(k, b)
            rem = 1 - done
            b_rem = rem * b
            n1, n2 = rng.sample(NAMES_ALL, 2)
            question = f"{n1} can do a job in {a} days and {n2} in {b} days. They work together for {k} days and then {n1} leaves. How many more days will {n2} take to finish the remaining work?"
            expl = f"Work done in {k} days = {k}×(1/{a} + 1/{b}) = {done}. Remaining = {rem}. {n2} takes {rem} × {b} = {fmt_num(b_rem)} more days."
            return question, make_numeric_options(b_rem, [1, 2, -1, 3, 4], rng, suffix=" days"), expl
        elif v == 1:
            # Efficiency ratio
            eff_pct = rng.choice([20, 25, 40, 50, 60])
            a_days = rng.choice([12, 15, 16, 20, 24, 30])
            # A is eff_pct% more efficient than B => B takes a_days * (100+eff)/100
            b_days = Fraction(a_days * (100 + eff_pct), 100)
            comb = Fraction(a_days * b_days, a_days + b_days)
            n1, n2 = rng.sample(NAMES_ALL, 2)
            question = f"{n1} is {eff_pct}% more efficient than {n2}. If {n1} alone can complete a task in {a_days} days, in how many days can they complete it together?"
            expl = f"Efficiency ratio {n1}:{n2} = {100+eff_pct}:100. So {n2} takes {fmt_num(b_days)} days. Combined time = ({a_days} × {fmt_num(b_days)}) / ({a_days} + {fmt_num(b_days)}) = {fmt_num(comb)} days."
            return question, make_numeric_options(comb, [1, 2, -1, 3, Fraction(1, 2)], rng, suffix=" days"), expl
        elif v == 2:
            # Wages proportional to work done
            a, b, c = rng.choice([(6, 8, 12), (10, 12, 15), (12, 15, 20), (8, 12, 24)])
            total_wage = rng.choice([2400, 3600, 4800, 6000, 7200])
            lcm = math.lcm(a, b, c)
            wa, wb, wc = lcm // a, lcm // b, lcm // c
            share_b = Fraction(total_wage * wb, wa + wb + wc)
            n1, n2, n3 = rng.sample(NAMES_ALL, 3)
            question = f"{n1}, {n2}, and {n3} can do a piece of work in {a}, {b}, and {c} days respectively. They finish it together and earn ₹{total_wage}. What is {n2}'s share?"
            expl = f"Efficiency ratio = 1/{a} : 1/{b} : 1/{c} = {wa} : {wb} : {wc}. {n2}'s share = {total_wage} × {wb} / {wa+wb+wc} = ₹{fmt_num(share_b)}."
            return question, make_numeric_options(share_b, [100, -100, 200, -200, 300], rng, prefix="₹"), expl
        else:
            # M1 D1 H1 / W1 = M2 D2 H2 / W2
            m1, d1, h1 = rng.choice([(12, 10, 8), (15, 12, 6), (18, 10, 8), (20, 15, 6), (16, 12, 9)])
            m2 = rng.choice([10, 12, 15, 24])
            h2 = rng.choice([6, 8, 9, 10])
            prod = m1 * d1 * h1
            if prod % (m2 * h2) != 0:
                m2, h2 = m1 // 2 if m1 % 2 == 0 else m1, h1
            d2 = Fraction(prod, m2 * h2)
            question = f"If {m1} technicians working {h1} hours a day can assemble a system in {d1} days, how many days will {m2} technicians take working {h2} hours a day?"
            expl = f"Using M1×D1×H1 = M2×D2×H2: {m1}×{d1}×{h1} = {m2}×D2×{h2} => D2 = {fmt_num(d2)} days."
            return question, make_numeric_options(d2, [1, 2, -1, 3, 4], rng, suffix=" days"), expl

    elif diff == "Hard":
        if v == 0:
            # Alternate days working
            a = rng.choice([10, 12, 15, 16, 20])
            b = rng.choice([x for x in [12, 15, 20, 24, 30] if x != a])
            lcm = math.lcm(a, b)
            ra, rb = lcm // a, lcm // b
            cycle = ra + rb
            full_cycles = lcm // cycle
            rem = lcm % cycle
            days = Fraction(full_cycles * 2, 1)
            if rem > 0:
                if rem <= ra:
                    days += Fraction(rem, ra)
                else:
                    days += 1 + Fraction(rem - ra, rb)
            n1, n2 = rng.sample(NAMES_ALL, 2)
            question = f"{n1} and {n2} can finish a task in {a} and {b} days respectively. If they work on alternate days starting with {n1} on Day 1, in how many days will the work be completed?"
            expl = f"Assume total work = LCM({a},{b}) = {lcm} units. {n1} does {ra}/day, {n2} does {rb}/day. In 2 days (1 cycle), {cycle} units are completed. After {full_cycles} cycles ({full_cycles*2} days), {full_cycles*cycle} units are done; remaining {rem} units finish in {fmt_num(days - full_cycles*2)} days. Total = {fmt_num(days)} days."
            return question, make_numeric_options(days, [1, -1, 2, Fraction(1, 2), Fraction(-1, 2)], rng, suffix=" days"), expl
        elif v == 1:
            # 3 pipes: two fill, one empties
            p1, p2, p3 = rng.choice([(12, 15, 20), (15, 20, 30), (10, 15, 12), (20, 30, 24), (16, 24, 48)])
            net = Fraction(1, p1) + Fraction(1, p2) - Fraction(1, p3)
            ans = 1 / net
            question = f"Pipes P and Q can fill a cistern in {p1} and {p2} minutes respectively, while pipe R can empty the full cistern in {p3} minutes. If all three pipes are opened together, how long will it take to fill the cistern?"
            expl = f"Net hourly rate = 1/{p1} + 1/{p2} - 1/{p3} = {net}. Total time = {fmt_num(ans)} minutes."
            return question, make_numeric_options(ans, [2, -2, 3, -3, 5], rng, suffix=" min"), expl
        elif v == 2:
            # A+B, B+C, C+A pairwise times
            a, b, c = rng.choice([(10, 15, 30), (12, 15, 20), (15, 20, 60), (20, 30, 60), (12, 24, 24)])
            ab = Fraction(a * b, a + b)
            bc = Fraction(b * c, b + c)
            ca = Fraction(c * a, c + a)
            all3 = Fraction(1, Fraction(1, a) + Fraction(1, b) + Fraction(1, c))
            question = f"A and B together can finish a job in {fmt_num(ab)} days, B and C in {fmt_num(bc)} days, and C and A in {fmt_num(ca)} days. In how many days can A, B, and C working together finish the job?"
            expl = f"2(1/A + 1/B + 1/C) = 1/{fmt_num(ab)} + 1/{fmt_num(bc)} + 1/{fmt_num(ca)}. Dividing by 2 gives combined 1-day rate = {1/all3}, so total time = {fmt_num(all3)} days."
            return question, make_numeric_options(all3, [1, -1, 2, -2, 3], rng, suffix=" days"), expl
        else:
            # Men and women OR condition -> AND condition
            m1 = rng.choice([3, 4, 5, 6])
            w1 = rng.choice([4, 6, 8, 9])
            d1 = rng.choice([12, 15, 16, 20, 24])
            m2 = rng.randint(2, m1 + 2)
            w2 = rng.randint(2, w1 + 2)
            # m1 M = w1 W in d1 days => 1 M = 1/(m1*d1), 1 W = 1/(w1*d1)
            rate = Fraction(m2, m1 * d1) + Fraction(w2, w1 * d1)
            ans = 1 / rate
            question = f"If {m1} men or {w1} women can complete a piece of work in {d1} days, in how many days can {m2} men and {w2} women complete the same work together?"
            expl = f"1 man's 1-day work = 1/({m1}×{d1}), 1 woman's = 1/({w1}×{d1}). Combined daily rate = {m2}/{m1*d1} + {w2}/{w1*d1} = {rate}. Time = {fmt_num(ans)} days."
            return question, make_numeric_options(ans, [1, -1, 2, -2, 3], rng, suffix=" days"), expl

    else:  # Advanced
        if v == 0:
            # Contractor shifts workers partway
            total_days = rng.choice([30, 40, 45, 50, 60])
            init_men = rng.choice([20, 25, 30, 40])
            elapsed = rng.choice([10, 15, 20])
            extra_men = rng.choice([10, 15, 20])
            frac_done = Fraction(rng.choice([1, 1, 2]), rng.choice([3, 4, 5]))
            # Actual work done in elapsed days by init_men = frac_done. Remaining = 1 - frac_done.
            # Remaining man-days required = init_men * elapsed * (1 - frac_done) / frac_done
            rem_man_days = Fraction(init_men * elapsed) * (1 - frac_done) / frac_done
            days_needed = rem_man_days / (init_men + extra_men)
            # Wait: check total days vs contracted days
            actual_total = elapsed + days_needed
            ahead = total_days - actual_total
            if ahead > 0:
                question = f"A contractor undertook to finish a project in {total_days} days and employed {init_men} workers. After {elapsed} days, only {frac_done} of the work was done, so he added {extra_men} more workers. How many days ahead of schedule was the project finished?"
                expl = f"Work done by {init_men} workers in {elapsed} days = {frac_done}. Remaining {1-frac_done} work requires {fmt_num(rem_man_days)} worker-days. With {init_men+extra_men} workers, remaining time = {fmt_num(days_needed)} days. Total = {fmt_num(actual_total)} days, finishing {fmt_num(ahead)} days ahead of {total_days} days."
                return question, make_numeric_options(ahead, [1, -1, 2, -2, 3], rng, suffix=" days"), expl
            else:
                question = f"A contractor employed {init_men} workers for {elapsed} days to finish {frac_done} of a job. He then added {extra_men} workers. How many total days did the entire job take?"
                expl = f"Remaining {1-frac_done} work requires {fmt_num(rem_man_days)} worker-days. With {init_men+extra_men} workers, remaining time = {fmt_num(days_needed)} days. Total = {elapsed} + {fmt_num(days_needed)} = {fmt_num(actual_total)} days."
                return question, make_numeric_options(actual_total, [2, -2, 4, -4, 5], rng, suffix=" days"), expl
        elif v == 1:
            # Pipe left open with leak discovered late
            p1, p2 = rng.choice([(12, 18), (15, 20), (10, 15), (20, 30)])
            comb = Fraction(p1 * p2, p1 + p2)
            # Say tank normally fills in comb hrs, with leak takes comb + extra
            extra = rng.choice([2, 3, 4])
            with_leak = comb + extra
            leak_rate = (1 / comb) - (1 / with_leak)
            leak_time = 1 / leak_rate
            question = f"Two inlet pipes A and B can fill a tank in {p1} hours and {p2} hours respectively. Due to a leak in the tank, it takes {fmt_num(extra)} hours longer than usual to fill when both pipes are open. In how many hours can the leak empty a full tank?"
            expl = f"Normal fill time = {fmt_num(comb)} hrs (rate {1/comb}/hr). With leak, fill time = {fmt_num(with_leak)} hrs (rate {1/with_leak}/hr). Leak rate = {1/comb} - {1/with_leak} = {leak_rate}/hr => empties in {fmt_num(leak_time)} hours."
            return question, make_numeric_options(leak_time, [3, -3, 5, -5, 8], rng, suffix=" hours"), expl
        elif v == 2:
            # Two equations in men & women efficiency
            m1, w1, d1 = 4, 6, 8
            m2, w2, d2 = 3, 7, 10
            # Let's parameterize cleanly: choose 1/M = a/lcm_base, 1/W = b/lcm_base
            m_rate = Fraction(1, rng.choice([40, 48, 60, 80]))
            w_rate = Fraction(1, rng.choice([80, 96, 120, 160]))
            m1, w1 = rng.randint(2, 5), rng.randint(3, 6)
            m2, w2 = m1 + 2, max(1, w1 - 2)
            d1 = 1 / (m1 * m_rate + w1 * w_rate)
            d2 = 1 / (m2 * m_rate + w2 * w_rate)
            w_target = rng.choice([8, 10, 12])
            ans = 1 / (w_target * w_rate)
            question = f"{m1} men and {w1} women can complete a job in {fmt_num(d1)} days, while {m2} men and {w2} women can complete it in {fmt_num(d2)} days. In how many days will {w_target} women complete the job?"
            expl = f"Solving {m1}M + {w1}W = 1/({fmt_num(d1)}) and {m2}M + {w2}W = 1/({fmt_num(d2)}) gives 1 woman's 1-day work W = {w_rate}. Therefore {w_target} women complete it in 1/({w_target}×{w_rate}) = {fmt_num(ans)} days."
            return question, make_numeric_options(ans, [2, -2, 4, -4, 5], rng, suffix=" days"), expl
        else:
            # A leaves k days BEFORE completion
            a, b, c = rng.choice([(12, 15, 20), (15, 20, 30), (10, 12, 15), (16, 24, 48)])
            k = rng.choice([2, 3, 4])
            # Total work 1 = (T-k)/a + T/b + T/c => T(1/a + 1/b + 1/c) = 1 + k/a
            total_t = (1 + Fraction(k, a)) / (Fraction(1, a) + Fraction(1, b) + Fraction(1, c))
            question = f"A, B, and C can individually complete a task in {a}, {b}, and {c} days. They start together, but A leaves {k} days before the completion of the task. In how many total days is the task finished?"
            expl = f"Let total days be T. A worked for (T-{k}) days while B and C worked for T days. (T-{k})/{a} + T/{b} + T/{c} = 1 => T(1/{a}+1/{b}+1/{c}) = 1 + {k}/{a} => T = {fmt_num(total_t)} days."
            return question, make_numeric_options(total_t, [1, -1, 2, -2, Fraction(1, 2)], rng, suffix=" days"), expl


def gen_tsd(diff, rng):
    v = rng.randint(0, 3)
    if diff == "Easy":
        if v == 0:
            kmh = rng.choice([36, 45, 54, 63, 72, 90, 108, 126])
            ms = Fraction(kmh * 5, 18)
            question = f"Convert a train's speed of {kmh} km/hr into meters per second (m/s)."
            expl = f"Multiply by 5/18: {kmh} × (5/18) = {fmt_num(ms)} m/s."
            return question, make_numeric_options(ms, [2, -2, 5, -5, 4], rng, suffix=" m/s"), expl
        elif v == 1:
            speed = rng.choice([36, 45, 54, 72, 90])
            ms = speed * 5 // 18
            time_s = rng.randint(10, 28)
            length = ms * time_s
            question = f"A train running at {speed} km/hr crosses an electric pole in {time_s} seconds. What is the length of the train?"
            expl = f"Speed = {speed} × 5/18 = {ms} m/s. Length = Speed × Time = {ms} × {time_s} = {length} meters."
            return question, make_numeric_options(length, [20, -20, 40, -40, 50], rng, suffix=" m"), expl
        elif v == 2:
            dist = rng.randint(12, 48) * 10
            spd = rng.choice([30, 40, 50, 60, 80])
            t = Fraction(dist, spd)
            c1, c2 = rng.sample(CITIES, 2)
            question = f"A car travels from {c1} to {c2}, covering {dist} km at an average speed of {spd} km/hr. How long does the journey take?"
            expl = f"Time = Distance / Speed = {dist} / {spd} = {fmt_num(t)} hours."
            return question, make_numeric_options(t, [1, -1, 2, Fraction(1, 2)], rng, suffix=" hrs"), expl
        else:
            still = rng.randint(8, 22)
            stream = rng.randint(2, 6)
            t = rng.randint(2, 5)
            d = (still + stream) * t
            question = f"A boat's speed in still water is {still} km/hr and the speed of the stream is {stream} km/hr. How far will it travel downstream in {t} hours?"
            expl = f"Downstream speed = {still} + {stream} = {still+stream} km/hr. Distance = {still+stream} × {t} = {d} km."
            return question, make_numeric_options(d, [5, -5, 10, -10, 15], rng, suffix=" km"), expl

    elif diff == "Medium":
        if v == 0:
            # Average speed for equal distances
            s1, s2 = rng.choice([(20, 30), (30, 60), (40, 60), (30, 45), (40, 120), (50, 75), (60, 90)])
            avg = Fraction(2 * s1 * s2, s1 + s2)
            c1, c2 = rng.sample(CITIES, 2)
            question = f"A motorist drives from {c1} to {c2} at {s1} km/hr and returns along the same route at {s2} km/hr. Find the average speed for the entire round trip."
            expl = f"Average speed for equal distances = 2xy/(x+y) = (2 × {s1} × {s2}) / ({s1} + {s2}) = {fmt_num(avg)} km/hr."
            return question, make_numeric_options(avg, [2, -2, 4, -4, 5], rng, suffix=" km/hr"), expl
        elif v == 1:
            # Train crossing a platform
            len_t = rng.choice([120, 150, 180, 200, 240, 250])
            len_p = rng.choice([180, 220, 250, 300, 350, 400])
            speed_kmh = rng.choice([54, 72, 90])
            ms = speed_kmh * 5 // 18
            time_s = Fraction(len_t + len_p, ms)
            question = f"A {len_t} m long train moving at {speed_kmh} km/hr crosses a platform of length {len_p} m. In how many seconds does it cross the platform completely?"
            expl = f"Speed = {speed_kmh} × 5/18 = {ms} m/s. Total distance = {len_t} + {len_p} = {len_t+len_p} m. Time = {len_t+len_p} / {ms} = {fmt_num(time_s)} seconds."
            return question, make_numeric_options(time_s, [2, -2, 4, -4, 5], rng, suffix=" sec"), expl
        elif v == 2:
            # Upstream / downstream speed -> still water / stream
            down = rng.randint(14, 28)
            up = rng.randint(6, down - 4)
            if (down + up) % 2 != 0:
                down += 1
            still = (down + up) // 2
            stream = (down - up) // 2
            ask = rng.choice(["still", "stream"])
            ans = still if ask == "still" else stream
            label = "speed of the boat in still water" if ask == "still" else "speed of the current"
            question = f"A boat rows {down * 2} km downstream in 2 hours and {up * 3} km upstream in 3 hours. Find the {label}."
            expl = f"Downstream speed = {down} km/hr, Upstream speed = {up} km/hr. Still water = ({down}+{up})/2 = {still} km/hr; Stream = ({down}-{up})/2 = {stream} km/hr."
            return question, make_numeric_options(ans, [1, -1, 2, -2, 3], rng, suffix=" km/hr"), expl
        else:
            # Early / late arrival
            s1, s2 = rng.choice([(4, 5), (5, 6), (10, 12), (20, 30), (30, 40), (40, 50)])
            t_diff_min = rng.choice([10, 12, 15, 20, 24, 30])
            # Distance = (s1*s2)/(s2-s1) * (t_diff/60)
            dist = Fraction(s1 * s2 * t_diff_min, (s2 - s1) * 60)
            late_m = t_diff_min // 2
            early_m = t_diff_min - late_m
            name = rng.choice(NAMES_ALL)
            question = f"Walking at {s1} km/hr, {name} reaches office {late_m} minutes late. Walking at {s2} km/hr, {name} reaches {early_m} minutes early. Find the distance to the office."
            expl = f"Total time difference = {late_m} + {early_m} = {t_diff_min} min = {t_diff_min}/60 hrs. Distance = [({s1}×{s2})/({s2}-{s1})] × ({t_diff_min}/60) = {fmt_num(dist)} km."
            return question, make_numeric_options(dist, [1, -1, 2, -2, 3], rng, suffix=" km"), expl

    elif diff == "Hard":
        if v == 0:
            # Two trains moving opposite or same direction
            l1, l2 = rng.choice([120, 140, 150, 180]), rng.choice([160, 180, 200, 220])
            s1, s2 = rng.choice([(45, 63), (54, 72), (36, 54), (40, 50)])
            opp = rng.choice([True, False])
            rel_kmh = (s1 + s2) if opp else abs(s1 - s2)
            rel_ms = Fraction(rel_kmh * 5, 18)
            t = Fraction(l1 + l2, rel_ms)
            dir_str = "opposite directions" if opp else "the same direction on parallel tracks"
            question = f"Two trains of lengths {l1} m and {l2} m are moving in {dir_str} at speeds of {s1} km/hr and {s2} km/hr. How much time will they take to completely cross each other?"
            expl = f"Relative speed = {rel_kmh} km/hr = {fmt_num(rel_ms)} m/s. Total distance = {l1} + {l2} = {l1+l2} m. Time = {l1+l2} / {fmt_num(rel_ms)} = {fmt_num(t)} seconds."
            return question, make_numeric_options(t, [2, -2, 4, -4, 6], rng, suffix=" sec"), expl
        elif v == 1:
            # Police & Thief pursuit
            d_gap = rng.choice([200, 300, 400, 500, 600])
            s_thief = rng.choice([8, 9, 10, 12])
            s_pol = s_thief + rng.choice([2, 3, 4])
            # In same units: time = (d_gap/1000) / (s_pol - s_thief) hrs -> thief distance = time * s_thief * 1000 m
            dist_thief = Fraction(d_gap * s_thief, s_pol - s_thief)
            question = f"A policeman spots a thief {d_gap} m ahead. The thief starts running at {s_thief} km/hr and the policeman chases at {s_pol} km/hr. How far will the thief have run before being caught?"
            expl = f"Relative speed = {s_pol} - {s_thief} = {s_pol-s_thief} km/hr. Time to catch = {d_gap}m / ({s_pol-s_thief} km/hr). Distance covered by thief = {d_gap} × ({s_thief}/{s_pol-s_thief}) = {fmt_num(dist_thief)} m."
            return question, make_numeric_options(dist_thief, [100, -100, 200, -200, 150], rng, suffix=" m"), expl
        elif v == 2:
            # Circular track meeting
            track = rng.choice([400, 600, 800, 1000, 1200])
            s1 = rng.choice([4, 5, 6, 8])
            s2 = rng.choice([x for x in [6, 8, 9, 10, 12] if x != s1])
            opp = rng.choice([True, False])
            rel = (s1 + s2) if opp else abs(s1 - s2)
            t = Fraction(track, rel)
            dir_s = "opposite directions" if opp else "the same direction"
            question = f"Two runners start from the same point on a {track} m circular track running in {dir_s} at {s1} m/s and {s2} m/s. After how many seconds will they meet for the first time?"
            expl = f"Relative speed = {rel} m/s. First meeting time = Track length / Relative speed = {track} / {rel} = {fmt_num(t)} seconds."
            return question, make_numeric_options(t, [10, -10, 20, -20, 30], rng, suffix=" sec"), expl
        else:
            # Excluding stoppages vs including stoppages
            s_fast = rng.choice([50, 54, 60, 72, 80, 90])
            stop_min = rng.choice([6, 10, 12, 15, 20])
            s_slow = s_fast * (60 - stop_min) // 60
            question = f"Excluding stoppages, the speed of an express bus is {s_fast} km/hr and including stoppages, it is {s_slow} km/hr. For how many minutes does the bus stop per hour?"
            expl = f"Stoppage minutes per hour = [(Fast - Slow) / Fast] × 60 = [({s_fast} - {s_slow}) / {s_fast}] × 60 = {stop_min} minutes."
            return question, make_numeric_options(stop_min, [2, -2, 4, -4, 5], rng, suffix=" min"), expl

    else:  # Advanced
        if v == 0:
            # Circular track meeting at starting point for 3 runners
            track = rng.choice([600, 900, 1200, 1500])
            s1, s2, s3 = rng.choice([(3, 4, 5), (4, 5, 6), (5, 6, 10), (3, 5, 6)])
            t1, t2, t3 = Fraction(track, s1), Fraction(track, s2), Fraction(track, s3)
            # LCM of fractions = lcm(nums)/gcd(dens)
            num_lcm = math.lcm(t1.numerator, t2.numerator, t3.numerator)
            den_gcd = math.gcd(t1.denominator, t2.denominator, t3.denominator)
            ans = Fraction(num_lcm, den_gcd)
            question = f"Three cyclists start together from the starting line on a {track} m circular velodrome at speeds of {s1} m/s, {s2} m/s, and {s3} m/s. After how many seconds will all three meet at the starting point together?"
            expl = f"Lap times are {fmt_num(t1)}s, {fmt_num(t2)}s, {fmt_num(t3)}s. Time to meet at start = LCM({fmt_num(t1)}, {fmt_num(t2)}, {fmt_num(t3)}) = {fmt_num(ans)} seconds."
            return question, make_numeric_options(ans, [60, -60, 120, -120, 180], rng, suffix=" sec"), expl
        elif v == 1:
            # Boat upstream/downstream sum of times
            still = rng.choice([10, 12, 14, 15, 16])
            stream = rng.choice([2, 3, 4, 5])
            down, up = still + stream, still - stream
            d = rng.choice([24, 36, 48, 60, 72])
            tot_t = Fraction(d, down) + Fraction(d, up)
            question = f"A motorboat travels {d} km downstream and returns to the starting point. If its speed in still water is {still} km/hr and the stream flows at {stream} km/hr, find the total round-trip time."
            expl = f"Downstream speed = {down} km/hr; Upstream speed = {up} km/hr. Total time = {d}/{down} + {d}/{up} = {fmt_num(tot_t)} hours."
            return question, make_numeric_options(tot_t, [1, -1, 2, Fraction(1, 2), Fraction(-1, 2)], rng, suffix=" hrs"), expl
        elif v == 2:
            # Race head start & beats by seconds/meters
            race = rng.choice([500, 800, 1000])
            head = rng.choice([40, 50, 80, 100])
            t_b = rng.choice([40, 50, 80, 100])
            # Suppose A runs full race in t_a, beats B by t_beat seconds despite giving head m start:
            # Or simpler: A runs race m in t_a sec, B runs in t_b sec
            t_a = rng.choice([40, 50, 80, 100])
            t_b = t_a + rng.choice([10, 15, 20, 25])
            # Distance by which A beats B = race * (t_b - t_a) / t_b
            beat_m = Fraction(race * (t_b - t_a), t_b)
            n1, n2 = rng.sample(NAMES_ALL, 2)
            question = f"In a {race} m race, {n1} completes the course in {t_a} seconds while {n2} takes {t_b} seconds. By how many meters does {n1} beat {n2}?"
            expl = f"When {n1} finishes at {t_a}s, {n2} still needs {t_b-t_a}s to finish. Distance left for {n2} = ({race}/{t_b}) × {t_b-t_a} = {fmt_num(beat_m)} m."
            return question, make_numeric_options(beat_m, [10, -10, 20, -20, 25], rng, suffix=" m"), expl
        else:
            # Fractional speed change causes extra delay
            num, den = rng.choice([(3, 4), (4, 5), (5, 6), (5, 7), (2, 3)])
            delay = rng.choice([12, 15, 20, 24, 30])
            # (den/num - 1) * T = delay => T = delay * num / (den - num)
            usual = Fraction(delay * num, den - num)
            question = f"Walking at {num}/{den} of her usual speed, an engineer reaches her office {delay} minutes late. What is her usual travel time?"
            expl = f"Speed ratio = {num}:{den} => Time ratio = {den}:{num}. Difference ({den}-{num}) = {den-num} parts = {delay} min. Usual time ({num} parts) = {delay} × {num}/{den-num} = {fmt_num(usual)} minutes."
            return question, make_numeric_options(usual, [5, -5, 10, -10, 15], rng, suffix=" min"), expl


def gen_ratio(diff, rng):
    v = rng.randint(0, 3)
    if diff == "Easy":
        if v == 0:
            a, b, c = rng.choice([(2, 3, 4), (3, 4, 5), (2, 5, 7), (4, 5, 6), (3, 5, 8)])
            k = rng.randint(5, 25) * 10
            total = (a + b + c) * k
            idx = rng.choice([0, 1, 2])
            share = [a, b, c][idx] * k
            names = rng.sample(NAMES_ALL, 3)
            question = f"₹{total} is divided among {names[0]}, {names[1]}, and {names[2]} in the ratio {a}:{b}:{c}. Find {names[idx]}'s share."
            expl = f"Sum of ratio parts = {a}+{b}+{c} = {a+b+c}. {names[idx]}'s share = {total} × {[a,b,c][idx]}/{a+b+c} = ₹{share}."
            return question, make_numeric_options(share, [50, -50, 100, -100, 150], rng, prefix="₹"), expl
        elif v == 1:
            a, b = rng.choice([(2, 3), (3, 4), (4, 5), (5, 6), (3, 7)])
            c, d = rng.choice([(4, 5), (5, 7), (6, 7), (8, 9), (2, 5)])
            # A:B = a:b, B:C = c:d -> A:C = ac : bd
            ac, bd = a * c, b * d
            g = math.gcd(ac, bd)
            ans_s = f"{ac // g}:{bd // g}"
            question = f"If A : B = {a} : {b} and B : C = {c} : {d}, find the ratio A : C in simplest form."
            expl = f"A/C = (A/B) × (B/C) = ({a}/{b}) × ({c}/{d}) = {ac}/{bd} = {ans_s}."
            dists = [f"{bd//g}:{ac//g}", f"{a+c}:{b+d}", f"{ac//g + 1}:{bd//g}", f"{a*d}:{b*c}"]
            return question, make_options(ans_s, dists, rng), expl
        elif v == 2:
            a, b = rng.randint(3, 12), rng.randint(4, 15)
            c = a * rng.randint(2, 6)
            # a : b :: c : x => x = b*c/a
            ans = (b * c) // a
            question = f"Find the fourth proportional to {a}, {b}, and {c}."
            expl = f"Fourth proportional x satisfies {a}/{b} = {c}/x => x = ({b} × {c}) / {a} = {ans}."
            return question, make_numeric_options(ans, [2, -2, 4, -4, 6], rng), expl
        else:
            x = rng.randint(2, 9) * rng.randint(2, 5)
            a = rng.randint(2, 6)
            # mean proportional between a^2 * k and b^2 * k? Better: m*n is square
            p = rng.choice([4, 9, 16, 25, 36])
            q = rng.choice([x for x in [9, 16, 25, 36, 49, 64] if x != p])
            mean_p = int(math.isqrt(p * q))
            question = f"Find the mean proportional between {p} and {q}."
            expl = f"Mean proportional = √({p} × {q}) = √{p*q} = {mean_p}."
            return question, make_numeric_options(mean_p, [2, -2, 4, -4, 6], rng), expl

    elif diff == "Medium":
        if v == 0:
            # Coins in a bag
            r1, r2, r3 = rng.choice([(2, 3, 5), (3, 4, 5), (1, 2, 4), (3, 5, 8), (4, 5, 6)])
            k = rng.randint(4, 20) * 2
            # Denominations: ₹1, ₹2, ₹5 (or 50p, 25p)
            val_paise = (r1 * 100 + r2 * 50 + r3 * 25) * k
            total_rs = Fraction(val_paise, 100)
            if total_rs.denominator == 1:
                c_ask = rng.choice([("₹1", r1*k), ("50-paise", r2*k), ("25-paise", r3*k)])
                question = f"A bag contains ₹1, 50-paise, and 25-paise coins in the ratio {r1}:{r2}:{r3}, totaling ₹{total_rs.numerator}. How many {c_ask[0]} coins are in the bag?"
                expl = f"Value of 1 set = {r1}(₹1) + {r2}(₹0.50) + {r3}(₹0.25) = ₹{val_paise/(100*k)}. Multiplier k = {total_rs.numerator} / {val_paise/(100*k)} = {k}. Count of {c_ask[0]} coins = {c_ask[1]}."
                return question, make_numeric_options(c_ask[1], [4, -4, 8, -8, 10], rng), expl
            else:
                k *= 2
                val_rs = (r1 * 100 + r2 * 50 + r3 * 25) * k // 100
                question = f"A bag contains ₹1, 50-paise, and 25-paise coins in the ratio {r1}:{r2}:{r3}, totaling ₹{val_rs}. How many 25-paise coins are in the bag?"
                expl = f"Multiplier k = {k}. Count of 25-paise coins = {r3} × {k} = {r3*k}."
                return question, make_numeric_options(r3 * k, [4, -4, 8, -8, 12], rng), expl
        elif v == 1:
            # Income, Expenditure, Savings
            inc_a, inc_b = rng.choice([(3, 4), (4, 5), (5, 6), (5, 7)])
            exp_a, exp_b = rng.choice([(2, 3), (3, 4), (4, 5), (3, 5)])
            while inc_a * exp_b == inc_b * exp_a:
                exp_b += 1
            k = rng.randint(3, 12) * 1000
            m = rng.randint(2, k // 1000 - 1) * 1000 if inc_a * k > exp_a * 1000 else k // 2
            # Actually let savings be equal S!
            # x*inc_a - y*exp_a = S and x*inc_b - y*exp_b = S
            # Choose x, y cleanly so S > 0
            x_u = rng.randint(5, 15) * 1000
            y_u = rng.randint(3, x_u // 1000 - 1) * 1000
            # Wait: make S equal for both if possible: choose x_u, y_u or ask directly for A's income when savings S1, S2 given
            s1 = inc_a * x_u - exp_a * y_u
            s2 = inc_b * x_u - exp_b * y_u
            if s1 > 0 and s2 > 0:
                inc_val = inc_a * x_u
                question = f"The monthly incomes of A and B are in the ratio {inc_a}:{inc_b} and their expenditures are in the ratio {exp_a}:{exp_b}. If A saves ₹{s1} and B saves ₹{s2}, find A's monthly income."
                expl = f"Let incomes be {inc_a}x, {inc_b}x and expenditures {exp_a}y, {exp_b}y. Solving {inc_a}x - {exp_a}y = {s1} and {inc_b}x - {exp_b}y = {s2} yields x = {x_u}. A's income = {inc_a} × {x_u} = ₹{inc_val}."
                return question, make_numeric_options(inc_val, [2000, -2000, 4000, -4000, 5000], rng, prefix="₹"), expl
            else:
                # fallback proportional split
                tot = (inc_a + inc_b) * x_u
                ans = inc_a * x_u
                question = f"Two partners A and B earn incomes in the ratio {inc_a}:{inc_b}. If their combined income is ₹{tot}, what is A's income?"
                expl = f"A's income = {tot} × {inc_a}/{inc_a+inc_b} = ₹{ans}."
                return question, make_numeric_options(ans, [2000, -2000, 5000, -5000, 3000], rng, prefix="₹"), expl
        elif v == 2:
            # Partnership with time
            c1 = rng.randint(2, 8) * 10000
            c2 = rng.randint(3, 10) * 10000
            t1 = rng.choice([12, 10, 8, 6])
            t2 = rng.choice([6, 8, 9, 10, 12])
            p1, p2 = c1 * t1, c2 * t2
            k = rng.randint(2, 8) * 500
            g = math.gcd(p1, p2)
            r1, r2 = p1 // g, p2 // g
            tot_profit = (r1 + r2) * k
            share1 = r1 * k
            n1, n2 = rng.sample(NAMES_ALL, 2)
            question = f"{n1} invests ₹{c1} for {t1} months and {n2} invests ₹{c2} for {t2} months in a venture. Out of a total annual profit of ₹{tot_profit}, find {n1}'s share."
            expl = f"Profit ratio = ({c1}×{t1}) : ({c2}×{t2}) = {r1} : {r2}. {n1}'s share = {tot_profit} × {r1}/{r1+r2} = ₹{share1}."
            return question, make_numeric_options(share1, [500, -500, 1000, -1000, 1500], rng, prefix="₹"), expl
        else:
            # Add x to both terms of a:b to get c:d
            r1, r2 = rng.choice([(2, 3), (3, 5), (4, 7), (5, 8)])
            u = rng.randint(4, 12)
            add_x = rng.randint(3, 10)
            n1, n2 = r1 * u + add_x, r2 * u + add_x
            g = math.gcd(n1, n2)
            c1, c2 = n1 // g, n2 // g
            question = f"Two numbers are in the ratio {r1}:{r2}. If {add_x} is added to each number, the ratio becomes {c1}:{c2}. Find the smaller original number."
            expl = f"({r1}x + {add_x}) / ({r2}x + {add_x}) = {c1}/{c2}. Cross-multiplying gives x = {u}. Smaller number = {r1} × {u} = {r1*u}."
            return question, make_numeric_options(r1 * u, [2, -2, 4, -4, 6], rng), expl

    elif diff == "Hard":
        if v == 0:
            # 3-partner partnership with unequal withdrawals/additions
            a0 = rng.choice([20000, 30000, 40000, 50000])
            b0 = rng.choice([30000, 40000, 60000])
            t_split = rng.choice([4, 6, 8])
            a_add = rng.choice([10000, 20000])
            b_sub = rng.choice([10000])
            pa = a0 * t_split + (a0 + a_add) * (12 - t_split)
            pb = b0 * t_split + (b0 - b_sub) * (12 - t_split)
            g = math.gcd(pa, pb)
            ra, rb = pa // g, pb // g
            mult = rng.randint(5, 25) * 100
            tot_p = (ra + rb) * mult
            ans = ra * mult
            n1, n2 = rng.sample(NAMES_ALL, 2)
            question = f"{n1} and {n2} start a business investing ₹{a0} and ₹{b0}. After {t_split} months, {n1} invests ₹{a_add} more while {n2} withdraws ₹{b_sub}. Out of a year-end profit of ₹{tot_p}, what is {n1}'s share?"
            expl = f"Investment-months: {n1} = {a0}×{t_split} + {a0+a_add}×{12-t_split} = {pa}; {n2} = {b0}×{t_split} + {b0-b_sub}×{12-t_split} = {pb}. Ratio = {ra}:{rb}. {n1}'s share = ₹{ans}."
            return question, make_numeric_options(ans, [500, -500, 1000, -1000, 2000], rng, prefix="₹"), expl
        elif v == 1:
            # Compound variation: A varies directly as B and inversely as sqrt(C) or C^2
            b1, c1 = rng.choice([(4, 9), (6, 16), (5, 25), (8, 4)])
            k_val = rng.choice([3, 6, 9, 12])
            a1 = k_val * b1 // int(math.isqrt(c1))
            b2 = rng.choice([6, 8, 10, 12])
            c2 = rng.choice([9, 16, 25, 36])
            a2 = Fraction(k_val * b2, int(math.isqrt(c2)))
            question = f"Quantity X varies directly as Y and inversely as √Z. When Y = {b1} and Z = {c1}, X = {a1}. Find X when Y = {b2} and Z = {c2}."
            expl = f"X = k·Y/√Z. Plugging in initial values: {a1} = k·{b1}/{int(math.isqrt(c1))} => k = {k_val}. For Y={b2}, Z={c2}: X = {k_val}×{b2}/{int(math.isqrt(c2))} = {fmt_num(a2)}."
            return question, make_numeric_options(a2, [2, -2, 3, -3, 4], rng), expl
        elif v == 2:
            # Cross-ratio algebra (a/b = c/d -> evaluate (pa+qb)/(ra-sb))
            a, b = rng.choice([(2, 3), (3, 4), (4, 5), (5, 7), (3, 7)])
            p, q, r, s = rng.randint(2, 5), rng.randint(1, 4), rng.randint(2, 6), rng.randint(1, 3)
            if r * a == s * b:
                r += 1
            val = Fraction(p * a + q * b, r * a - s * b)
            question = f"If x : y = {a} : {b}, evaluate the ratio ({p}x + {q}y) : ({r}x - {s}y)."
            expl = f"Substitute x = {a}k, y = {b}k: ({p}×{a} + {q}×{b}) / ({r}×{a} - {s}×{b}) = {p*a+q*b} / {r*a-s*b} = {fmt_num(val)}."
            ans_s = f"{val.numerator}:{val.denominator}" if val.denominator != 1 else f"{val.numerator}:1"
            dists = [f"{val.denominator}:{val.numerator}", f"{abs(val.numerator)+2}:{val.denominator}", f"{val.numerator}:{val.denominator+2}", f"{p+q}:{r+s}"]
            return question, make_options(ans_s, dists, rng), expl
        else:
            # Working partner salary + remaining capital split
            sal_pct = rng.choice([10, 15, 20, 25])
            c1, c2 = rng.choice([(30000, 45000), (40000, 60000), (50000, 75000), (20000, 30000)])
            g = math.gcd(c1, c2)
            r1, r2 = c1 // g, c2 // g
            unit = rng.randint(2, 8) * 100
            rem_tot = (r1 + r2) * unit
            # rem_tot = total * (100 - sal_pct)/100
            total = Fraction(rem_tot * 100, 100 - sal_pct)
            if total.denominator != 1:
                unit *= (100 - sal_pct) // math.gcd(100, 100 - sal_pct)
                rem_tot = (r1 + r2) * unit
                total = (rem_tot * 100) // (100 - sal_pct)
            else:
                total = total.numerator
            active_share = (total * sal_pct // 100) + r1 * unit
            n1, n2 = rng.sample(NAMES_ALL, 2)
            question = f"{n1} (working partner) and {n2} (sleeping partner) invest ₹{c1} and ₹{c2} respectively. {n1} receives {sal_pct}% of total profit for managing the business and the rest is divided in capital ratio. Out of ₹{total} total profit, how much does {n1} receive?"
            expl = f"{n1}'s management fee = {sal_pct}% of ₹{total} = ₹{total*sal_pct//100}. Remaining ₹{rem_tot} splits as {r1}:{r2}. {n1} gets {total*sal_pct//100} + {r1*unit} = ₹{active_share}."
            return question, make_numeric_options(active_share, [500, -500, 1000, -1000, 1500], rng, prefix="₹"), expl

    else:  # Advanced
        if v == 0:
            # Broken diamond value proportional to square of weight
            p1, p2, p3 = rng.choice([(1, 2, 3), (2, 3, 4), (1, 3, 5), (2, 3, 5)])
            tot_w = p1 + p2 + p3
            orig_sq = tot_w ** 2
            new_sq = p1**2 + p2**2 + p3**2
            loss_sq = orig_sq - new_sq
            k = rng.randint(2, 12) * 100
            loss_rs = loss_sq * k
            orig_price = orig_sq * k
            question = f"The price of a precious diamond is directly proportional to the square of its weight. A diamond accidentally breaks into three pieces with weights in the ratio {p1}:{p2}:{p3}. If the incurred loss in value is ₹{loss_rs}, find the original price of the unbroken diamond."
            expl = f"Original weight = {p1}+{p2}+{p3} = {tot_w} units, value = {orig_sq}k. Sum of pieces' values = ({p1}²+{p2}²+{p3}²)k = {new_sq}k. Loss = ({orig_sq}-{new_sq})k = {loss_sq}k = ₹{loss_rs} => k = {k}. Original price = {orig_sq}×{k} = ₹{orig_price}."
            return question, make_numeric_options(orig_price, [1000, -1000, 2000, -2000, 3000], rng, prefix="₹"), expl
        elif v == 1:
            # Engine speed reduction proportional to sqrt(wagons)
            u_speed = rng.choice([42, 48, 54, 60, 72])
            k_drop = rng.choice([4, 6, 8])
            w1 = rng.choice([4, 9, 16])
            drop1 = k_drop * int(math.isqrt(w1))
            s1 = u_speed - drop1
            # Max wagons such that k_drop * sqrt(W) < u_speed => sqrt(W) < u_speed/k_drop
            limit = u_speed / k_drop
            max_w = int(math.floor(limit ** 2))
            if max_w * k_drop * k_drop == u_speed * u_speed:
                max_w -= 1
            question = f"A locomotive moves at {u_speed} km/hr without wagons. The reduction in speed is directly proportional to the square root of the number of wagons attached. With {w1} wagons, its speed drops to {s1} km/hr. What is the maximum number of wagons it can pull and still move?"
            expl = f"Speed drop = k√W. With W={w1}, drop = {u_speed}-{s1} = {drop1} = k×{int(math.isqrt(w1))} => k = {k_drop}. To move, drop < {u_speed} => {k_drop}√W < {u_speed} => W < ({u_speed}/{k_drop})². Maximum integer W = {max_w}."
            return question, make_numeric_options(max_w, [1, -1, 2, -2, 4], rng), expl
        elif v == 2:
            # Two mixtures / alloys ratio combination to third
            a1, b1 = rng.choice([(1, 2), (2, 3), (3, 5), (4, 5)])
            a2, b2 = rng.choice([(3, 2), (5, 3), (7, 5), (3, 7)])
            # Mix equal quantities or m:n
            m, n = rng.choice([(1, 1), (2, 3), (3, 2), (3, 4)])
            # Normalize to (a1+b1)*(a2+b2)
            t1, t2 = a1 + b1, a2 + b2
            num_a = m * a1 * t2 + n * a2 * t1
            num_b = m * b1 * t2 + n * b2 * t1
            g = math.gcd(num_a, num_b)
            ans_s = f"{num_a // g}:{num_b // g}"
            question = f"Two vessels contain gold and silver in ratios {a1}:{b1} and {a2}:{b2}. If contents from the two vessels are melted together in the ratio {m}:{n}, what is the ratio of gold to silver in the new alloy?"
            expl = f"Gold fraction = ({m}×{a1}/{t1} + {n}×{a2}/{t2}) / ({m}+{n}); Silver fraction = ({m}×{b1}/{t1} + {n}×{b2}/{t2}) / ({m}+{n}). Ratio = {num_a}:{num_b} = {ans_s}."
            dists = [f"{num_b//g}:{num_a//g}", f"{a1+a2}:{b1+b2}", f"{num_a//g + 1}:{num_b//g}", f"{num_a//g}:{num_b//g + 2}"]
            return question, make_options(ans_s, dists, rng), expl
        else:
            # 3-tier proportional division with percentage adjustments
            a, b, c = rng.choice([(3, 4, 5), (4, 5, 6), (2, 3, 5)])
            pa, pb, pc = rng.choice([(10, 20, 25), (20, 25, 50), (15, 20, 40)])
            na, nb, nc = Fraction(a * (100 + pa), 100), Fraction(b * (100 + pb), 100), Fraction(c * (100 + pc), 100)
            lcm_d = math.lcm(na.denominator, nb.denominator, nc.denominator)
            ia, ib, ic = int(na * lcm_d), int(nb * lcm_d), int(nc * lcm_d)
            g = math.gcd(ia, math.gcd(ib, ic))
            ia, ib, ic = ia // g, ib // g, ic // g
            ans_s = f"{ia}:{ib}:{ic}"
            question = f"Seats for CSE, ECE, and ME in a college are in the ratio {a}:{b}:{c}. If seats are increased by {pa}%, {pb}%, and {pc}% respectively, find the new ratio of seats."
            expl = f"New ratio = {a}(1.{pa}) : {b}(1.{pb}) : {c}(1.{pc}) = {fmt_num(na)} : {fmt_num(nb)} : {fmt_num(nc)} = {ans_s}."
            dists = [f"{ic}:{ib}:{ia}", f"{a+pa}:{b+pb}:{c+pc}", f"{ia+1}:{ib}:{ic}", f"{ia}:{ib+2}:{ic}"]
            return question, make_options(ans_s, dists, rng), expl


def gen_probability(diff, rng):
    v = rng.randint(0, 3)
    if diff == "Easy":
        if v == 0:
            # Single die
            cond = rng.choice([
                ("greater than 4", Fraction(2, 6), "5, 6 -> 2/6 = 1/3"),
                ("an even number", Fraction(3, 6), "2, 4, 6 -> 3/6 = 1/2"),
                ("a prime number", Fraction(3, 6), "2, 3, 5 -> 3/6 = 1/2"),
                ("divisible by 3", Fraction(2, 6), "3, 6 -> 2/6 = 1/3"),
                ("less than 5", Fraction(4, 6), "1, 2, 3, 4 -> 4/6 = 2/3"),
                ("at most 2", Fraction(2, 6), "1, 2 -> 2/6 = 1/3"),
            ])
            n_faces = rng.choice(["standard 6-sided fair die", "unbiased six-faced cube"])
            question = f"A {n_faces} is rolled once. What is the probability of obtaining {cond[0]}?"
            expl = f"Favorable outcomes: {cond[2]}."
            dists = [Fraction(1, 6), Fraction(5, 6), Fraction(1, 4), Fraction(2, 3) if cond[1] != Fraction(2, 3) else Fraction(1, 2)]
            return question, make_options(fmt_num(cond[1]), [fmt_num(d) for d in dists], rng), expl
        elif v == 1:
            # Single ball drawn from bag
            r = rng.randint(3, 9)
            b = rng.randint(3, 9)
            g = rng.randint(2, 8)
            tot = r + b + g
            pick = rng.choice([("red", r), ("blue", b), ("green", g), ("not red", b + g)])
            prob = Fraction(pick[1], tot)
            question = f"An urn contains {r} red, {b} blue, and {g} green balls. One ball is drawn at random. Find the probability that it is {pick[0]}."
            expl = f"Total balls = {r}+{b}+{g} = {tot}. Favorable ({pick[0]}) = {pick[1]}. Probability = {pick[1]}/{tot} = {fmt_num(prob)}."
            dists = [Fraction(pick[1] + 1, tot), Fraction(max(1, pick[1] - 1), tot), Fraction(tot - pick[1], tot), Fraction(1, tot)]
            return question, make_options(fmt_num(prob), [fmt_num(d) for d in dists], rng), expl
        elif v == 2:
            # Card drawn from 52 deck
            case = rng.choice([
                ("a face card (Jack, Queen, or King)", Fraction(12, 52), "12 face cards / 52 = 3/13"),
                ("a Queen or an Ace", Fraction(8, 52), "4 Queens + 4 Aces = 8/52 = 2/13"),
                ("a red King", Fraction(2, 52), "2 red Kings (Hearts, Diamonds) / 52 = 1/26"),
                ("a card of Spades", Fraction(13, 52), "13 Spades / 52 = 1/4"),
                ("a black numbered card (2 to 10)", Fraction(18, 52), "9 black Clubs + 9 black Spades = 18/52 = 9/26"),
            ])
            question = f"One card is drawn at random from a well-shuffled standard 52-card deck. What is the probability of getting {case[0]}?"
            expl = f"Total outcomes = 52. {case[2]}."
            dists = [Fraction(1, 13), Fraction(1, 52), Fraction(4, 13), Fraction(1, 2), Fraction(5, 26)]
            return question, make_options(fmt_num(case[1]), [fmt_num(d) for d in dists], rng), expl
        else:
            # Coin tosses (2 or 3 coins)
            n_coins = rng.choice([2, 3, 4])
            k_heads = rng.randint(1, n_coins - 1)
            mode = rng.choice(["exactly", "at least"])
            tot = 2 ** n_coins
            if mode == "exactly":
                fav = math.comb(n_coins, k_heads)
            else:
                fav = sum(math.comb(n_coins, i) for i in range(k_heads, n_coins + 1))
            prob = Fraction(fav, tot)
            question = f"{n_coins} unbiased coins are tossed simultaneously. What is the probability of getting {mode} {k_heads} head(s)?"
            expl = f"Total outcomes = 2^{n_coins} = {tot}. Favorable outcomes = {fav}. Probability = {fav}/{tot} = {fmt_num(prob)}."
            dists = [Fraction(fav + 1, tot), Fraction(max(1, fav - 1), tot), Fraction(1, tot), Fraction(tot - fav, tot)]
            return question, make_options(fmt_num(prob), [fmt_num(d) for d in dists], rng), expl

    elif diff == "Medium":
        if v == 0:
            # Two dice sum
            target = rng.randint(4, 11)
            comp = rng.choice(["equal to", "greater than", "at most"])
            fav = 0
            for d1 in range(1, 7):
                for d2 in range(1, 7):
                    s = d1 + d2
                    if (comp == "equal to" and s == target) or (comp == "greater than" and s > target) or (comp == "at most" and s <= target):
                        fav += 1
            prob = Fraction(fav, 36)
            question = f"Two fair 6-sided dice are thrown together. What is the probability that the sum of the numbers is {comp} {target}?"
            expl = f"Total sample space = 6 × 6 = 36 pairs. Counting pairs where sum is {comp} {target} gives {fav} outcomes. Probability = {fav}/36 = {fmt_num(prob)}."
            dists = [Fraction(fav + 1, 36), Fraction(max(1, fav - 1), 36), Fraction(fav + 2, 36), Fraction(36 - fav, 36)]
            return question, make_options(fmt_num(prob), [fmt_num(d) for d in dists], rng), expl
        elif v == 1:
            # Drawing 2 balls without replacement (both same color or one each)
            r = rng.randint(3, 7)
            b = rng.randint(3, 7)
            tot = r + b
            case = rng.choice(["both are red", "one is red and one is blue", "both are of the same color"])
            total_ways = math.comb(tot, 2)
            if case == "both are red":
                fav = math.comb(r, 2)
            elif case == "one is red and one is blue":
                fav = r * b
            else:
                fav = math.comb(r, 2) + math.comb(b, 2)
            prob = Fraction(fav, total_ways)
            question = f"A box contains {r} red and {b} blue marbles. Two marbles are drawn at random without replacement. Find the probability that {case}."
            expl = f"Total ways = C({tot},2) = {total_ways}. Favorable ways = {fav}. Probability = {fav}/{total_ways} = {fmt_num(prob)}."
            dists = [Fraction(fav + 1, total_ways), Fraction(max(1, fav - 1), total_ways), Fraction(total_ways - fav, total_ways), Fraction(fav, tot * tot)]
            return question, make_options(fmt_num(prob), [fmt_num(d) for d in dists], rng), expl
        elif v == 2:
            # Independent events: A and B solve problem
            pa = Fraction(rng.randint(1, 4), rng.choice([4, 5, 6]))
            pb = Fraction(rng.randint(1, 4), rng.choice([5, 6, 7]))
            ask = rng.choice(["the problem is solved (by at least one)", "both solve the problem", "only one of them solves the problem"])
            if ask.startswith("the problem"):
                prob = 1 - (1 - pa) * (1 - pb)
            elif ask.startswith("both"):
                prob = pa * pb
            else:
                prob = pa * (1 - pb) + (1 - pa) * pb
            n1, n2 = rng.sample(NAMES_ALL, 2)
            question = f"The probability that {n1} solves a coding puzzle is {fmt_num(pa)} and that {n2} solves it independently is {fmt_num(pb)}. Find the probability that {ask}."
            expl = f"Using independent probabilities P(A)={fmt_num(pa)}, P(B)={fmt_num(pb)}: required probability = {fmt_num(prob)}."
            dists = [pa + pb if pa + pb <= 1 else Fraction(1, 2), (1 - pa) * (1 - pb), pa * pb if ask != "both solve the problem" else 1 - pa*pb, prob + Fraction(1, 10) if prob < Fraction(9, 10) else prob - Fraction(1, 10)]
            return question, make_options(fmt_num(prob), [fmt_num(d) for d in dists], rng), expl
        else:
            # Leap year vs non-leap year 53 Sundays/Mondays
            is_leap = rng.choice([True, False])
            day = rng.choice(["Sundays", "Mondays", "Fridays", "Saturdays"])
            prob = Fraction(2, 7) if is_leap else Fraction(1, 7)
            yr_str = "leap year" if is_leap else "non-leap year"
            extra = "2 odd days" if is_leap else "1 odd day"
            question = f"What is the probability that a randomly selected {yr_str} contains 53 {day}?"
            expl = f"A {yr_str} has 52 full weeks plus {extra}. Thus the probability of having 53 {day} is {fmt_num(prob)}."
            dists = [Fraction(3, 7), Fraction(5, 7), Fraction(1, 52), Fraction(2, 7) if not is_leap else Fraction(1, 7)]
            return question, make_options(fmt_num(prob), [fmt_num(d) for d in dists], rng), expl

    elif diff == "Hard":
        if v == 0:
            # Committee selection probability (at least k)
            m = rng.randint(4, 7)
            w = rng.randint(3, 6)
            size = rng.choice([3, 4])
            fav = sum(math.comb(w, i) * math.comb(m, size - i) for i in range(2, min(w, size) + 1))
            tot = math.comb(m + w, size)
            prob = Fraction(fav, tot)
            question = f"From a group of {m} men and {w} women, a committee of {size} members is chosen at random. What is the probability that the committee includes at least 2 women?"
            expl = f"Total committees = C({m+w},{size}) = {tot}. Favorable (≥2 women) = sum over k≥2 of C({w},k)×C({m},{size}-k) = {fav}. Probability = {fav}/{tot} = {fmt_num(prob)}."
            dists = [Fraction(fav + 2, tot), Fraction(max(1, fav - 2), tot), Fraction(tot - fav, tot), Fraction(fav, tot + 10)]
            return question, make_options(fmt_num(prob), [fmt_num(d) for d in dists], rng), expl
        elif v == 1:
            # Speak truth contradiction
            p_num = rng.choice([60, 70, 75, 80, 90])
            q_num = rng.choice([60, 75, 80, 85, 90])
            pa, pb = Fraction(p_num, 100), Fraction(q_num, 100)
            contradict = pa * (1 - pb) + (1 - pa) * pb
            n1, n2 = rng.sample(NAMES_ALL, 2)
            question = f"{n1} speaks the truth {p_num}% of the time and {n2} speaks the truth {q_num}% of the time. What is the probability that they contradict each other when stating the same fact?"
            expl = f"They contradict when one tells truth and the other lies: P(A)(1-P(B)) + (1-P(A))P(B) = ({pa})({1-pb}) + ({1-pa})({pb}) = {fmt_num(contradict)} ({float(contradict)*100:.1f}%)."
            ans_pct = f"{float(contradict)*100:.1f}".rstrip("0").rstrip(".") + "%"
            dists = [f"{float(pa*pb + (1-pa)*(1-pb))*100:.1f}".rstrip("0").rstrip(".") + "%", f"{abs(p_num-q_num)}%", f"{min(95, int(float(contradict)*100)+10)}%", f"{max(5, int(float(contradict)*100)-10)}%"]
            return question, make_options(ans_pct, dists, rng), expl
        elif v == 2:
            # 3 dice / 2 cards without replacement conditional
            r, b, g = rng.randint(3, 6), rng.randint(3, 6), rng.randint(2, 5)
            tot = r + b + g
            fav = r * b * g
            denom = math.comb(tot, 3)
            prob = Fraction(fav, denom)
            question = f"A bag contains {r} red, {b} black, and {g} green balls. Three balls are drawn simultaneously. What is the probability that all three balls are of different colors?"
            expl = f"Total ways = C({tot},3) = {denom}. Ways to pick 1 of each = {r}×{b}×{g} = {fav}. Probability = {fav}/{denom} = {fmt_num(prob)}."
            dists = [Fraction(fav + 3, denom), Fraction(max(1, fav - 3), denom), Fraction(denom - fav, denom), Fraction(1, denom)]
            return question, make_options(fmt_num(prob), [fmt_num(d) for d in dists], rng), expl
        else:
            # Conditional given first draw or sum condition on 2 dice
            target_sum = rng.choice([7, 8, 9, 10])
            pairs = [(a, b) for a in range(1, 7) for b in range(1, 7) if a + b == target_sum]
            # Condition: at least one die is 4 or 5
            cond_d = rng.choice([3, 4, 5])
            fav = sum(1 for a, b in pairs if a == cond_d or b == cond_d)
            prob = Fraction(fav, len(pairs))
            question = f"Two fair dice are rolled and their sum is observed to be {target_sum}. What is the conditional probability that the number {cond_d} appeared on at least one of the dice?"
            expl = f"Pairs summing to {target_sum}: {len(pairs)} pairs. Pairs among them containing {cond_d}: {fav}. Conditional probability = {fav}/{len(pairs)} = {fmt_num(prob)}."
            dists = [Fraction(fav + 1, len(pairs)), Fraction(fav, 36), Fraction(len(pairs) - fav, len(pairs)) if len(pairs) - fav != fav else Fraction(1, 6), Fraction(1, len(pairs) + 1)]
            return question, make_options(fmt_num(prob), [fmt_num(d) for d in dists], rng), expl

    else:  # Advanced
        if v == 0:
            # Bayes Theorem with two urns
            r1, b1 = rng.randint(2, 6), rng.randint(2, 6)
            r2, b2 = rng.randint(2, 6), rng.randint(2, 6)
            while r1 * (r2 + b2) == r2 * (r1 + b1):
                r2 += 1
            p_r_u1 = Fraction(r1, r1 + b1)
            p_r_u2 = Fraction(r2, r2 + b2)
            ask_u = rng.choice([1, 2])
            num = p_r_u1 if ask_u == 1 else p_r_u2
            prob = num / (p_r_u1 + p_r_u2)
            question = f"Urn I has {r1} red and {b1} black balls; Urn II has {r2} red and {b2} black balls. One urn is selected at random and a ball is drawn, which turns out to be red. By Bayes' Theorem, what is the probability it came from Urn {ask_u}?"
            expl = f"P(Red|U1) = {p_r_u1}, P(Red|U2) = {p_r_u2}. Since urn choice is 1/2 each, P(U{ask_u}|Red) = {num} / ({p_r_u1} + {p_r_u2}) = {fmt_num(prob)}."
            other = 1 - prob
            dists = [other, num, Fraction(r1 + r2, r1 + b1 + r2 + b2), (prob + Fraction(1, 5)) % 1 or Fraction(1, 3)]
            return question, make_options(fmt_num(prob), [fmt_num(d) for d in dists], rng), expl
        elif v == 1:
            # Binomial distribution exact k successes in n trials
            n = rng.choice([4, 5, 6])
            k = rng.randint(2, n - 1)
            p = Fraction(1, rng.choice([2, 3, 4]))
            prob = math.comb(n, k) * (p ** k) * ((1 - p) ** (n - k))
            question = f"A machine defect occurs independently with probability {fmt_num(p)} per item. In a batch of {n} items, what is the probability that exactly {k} items are defective?"
            expl = f"Binomial probability = C({n},{k}) × ({fmt_num(p)})^{k} × ({fmt_num(1-p)})^{n-k} = {math.comb(n,k)} × {fmt_num((p**k)*((1-p)**(n-k)))} = {fmt_num(prob)}."
            dists = [prob * 2 if prob * 2 < 1 else prob / 2, p ** k, math.comb(n, k) * (p ** n), (1 - p) ** (n - k)]
            return question, make_options(fmt_num(prob), [fmt_num(d) for d in dists], rng), expl
        elif v == 2:
            # Expected value / game or geometric first-success
            p = Fraction(1, rng.choice([3, 4, 5, 6]))
            # Alternating A starts throwing die / coin to get target
            # A wins = p / (1 - (1-p)^2) = p / (2p - p^2) = 1 / (2 - p)
            prob_a = Fraction(1, 2 - p)
            n1, n2 = rng.sample(NAMES_ALL, 2)
            question = f"{n1} and {n2} take turns rolling a fair die, starting with {n1}. A player wins immediately upon getting a target event of probability {fmt_num(p)}. Find the probability that {n1} wins the game."
            expl = f"P({n1} wins) = p + (1-p)²p + (1-p)⁴p + ... = p / [1 - (1-p)²] = 1 / (2 - p) = {fmt_num(prob_a)}."
            dists = [1 - prob_a, p, Fraction(1, 2), prob_a - Fraction(1, 10) if prob_a > Fraction(1, 5) else prob_a + Fraction(1, 10)]
            return question, make_options(fmt_num(prob_a), [fmt_num(d) for d in dists], rng), expl
        else:
            # Derangement probability (N letters in N envelopes, none in right place or exact 1)
            n = rng.choice([4, 5])
            def derange(m):
                if m == 0: return 1
                if m == 1: return 0
                a, b = 1, 0
                for i in range(2, m + 1):
                    a, b = b, (i - 1) * (a + b)
                return b
            ask = rng.choice(["none of the letters goes into its correct envelope", "at least one letter goes into its correct envelope"])
            d_n = derange(n)
            tot = math.factorial(n)
            prob = Fraction(d_n, tot) if ask.startswith("none") else Fraction(tot - d_n, tot)
            question = f"{n} distinct letters are placed randomly into {n} addressed envelopes. What is the probability that {ask}?"
            expl = f"Number of derangements D({n}) = {d_n} out of {n}! = {tot} total ways. Probability = {fmt_num(prob)}."
            dists = [Fraction(tot - d_n, tot) if ask.startswith("none") else Fraction(d_n, tot), Fraction(1, tot), Fraction(1, n), Fraction(n - 1, tot)]
            return question, make_options(fmt_num(prob), [fmt_num(d) for d in dists], rng), expl


def gen_pnc(diff, rng):
    v = rng.randint(0, 3)
    if diff == "Easy":
        if v == 0:
            word = rng.choice(["DELHI", "SMART", "BRAIN", "LOGIC", "PRIME", "TRAIN", "CLOUD", "STACK", "GRAPH", "QUICK", "STONE", "POWER", "PLANT", "FRAME", "CODE", "JAVA", "RUST", "NODE", "HASH", "SORT"])
            # Make sure all letters distinct
            while len(set(word)) != len(word):
                word = rng.choice(["DELHI", "SMART", "BRAIN", "LOGIC", "PRIME", "TRAIN", "CLOUD", "STACK", "GRAPH", "QUICK"])
            ans = math.factorial(len(word))
            question = f"In how many distinct ways can all the letters of the word '{word}' be arranged?"
            expl = f"The word '{word}' has {len(word)} distinct letters. Number of arrangements = {len(word)}! = {ans}."
            return question, make_numeric_options(ans, [ans // 2, -ans // 3, 24, 120], rng), expl
        elif v == 1:
            n = rng.randint(6, 12)
            r = rng.randint(2, 4)
            ans = math.comb(n, r)
            question = f"In how many ways can a committee of {r} students be selected from a group of {n} students?"
            expl = f"Number of combinations = C({n}, {r}) = {n}! / ({r}! × {n-r}!) = {ans}."
            return question, make_numeric_options(ans, [5, -5, 10, -10, 15], rng), expl
        elif v == 2:
            n = rng.randint(8, 25)
            ans = n * (n - 1) // 2
            question = f"At a tech conference, {n} participants shake hands with every other participant exactly once. How many total handshakes occur?"
            expl = f"Each handshake chooses 2 people: C({n}, 2) = {n}×{n-1}/2 = {ans}."
            return question, make_numeric_options(ans, [n, -n, 10, -10, 20], rng), expl
        else:
            n = rng.randint(5, 12)
            ans = math.factorial(n - 1)
            question = f"In how many distinct ways can {n} delegates be seated around a circular conference table?"
            expl = f"Circular permutations of {n} distinct people = ({n} - 1)! = {n-1}! = {ans}."
            return question, make_numeric_options(ans, [ans // 2, 24, 120, -24], rng), expl

    elif diff == "Medium":
        if v == 0:
            # Words with repeated letters
            word = rng.choice(["APPLE", "BANANA", "LEADER", "SUCCESS", "ARRANGE", "COLLEGE", "LETTER", "ENGINE", "SYSTEM", "CAREER", "OFFICE", "PYTHONIC", "GOOGLE", "AMAZON", "ORACLE", "VECTOR", "SERIES", "COMMON", "DEGREE", "NUMBER"])
            from collections import Counter
            c = Counter(word)
            denom = 1
            parts = []
            for ch, cnt in c.items():
                if cnt > 1:
                    denom *= math.factorial(cnt)
                    parts.append(f"{cnt}!({ch})")
            ans = math.factorial(len(word)) // denom
            question = f"How many distinct permutations can be formed using all the letters of the word '{word}'?"
            expl = f"Total letters = {len(word)}. Divide by factorials of repeated letters ({', '.join(parts) or 'none'}): {len(word)}! / {denom} = {ans}."
            return question, make_numeric_options(ans, [60, -60, 120, -120, 240], rng), expl
        elif v == 1:
            # Committee of men and women (fixed counts)
            m = rng.randint(5, 8)
            w = rng.randint(4, 7)
            km = rng.randint(2, 4)
            kw = rng.randint(2, 3)
            ans = math.comb(m, km) * math.comb(w, kw)
            question = f"In how many ways can a project team of {km} developers and {kw} designers be formed from {m} developers and {w} designers?"
            expl = f"Ways = C({m},{km}) × C({w},{kw}) = {math.comb(m,km)} × {math.comb(w,kw)} = {ans}."
            return question, make_numeric_options(ans, [20, -20, 40, -40, 60], rng), expl
        elif v == 2:
            # Diagonals of an n-sided polygon
            n = rng.randint(6, 20)
            ans = n * (n - 3) // 2
            question = f"How many diagonals does a convex polygon with {n} sides have?"
            expl = f"Diagonals = n(n - 3) / 2 = {n} × {n-3} / 2 = {ans}."
            return question, make_numeric_options(ans, [n, -n, 5, -5, 10], rng), expl
        else:
            # Digits forming k-digit numbers without repetition (even / div by 5)
            digits = sorted(rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 6))
            k = rng.choice([3, 4])
            evens = sum(1 for d in digits if d % 2 == 0)
            if evens == 0:
                digits[0] = 2
                evens = 1
            ans = evens * math.perm(len(digits) - 1, k - 1)
            question = f"How many {k}-digit even numbers can be formed using the digits {{{', '.join(map(str, digits))}}} without repetition?"
            expl = f"The units place must be an even digit ({evens} choices). Remaining {k-1} places are filled from remaining {len(digits)-1} digits: {evens} × P({len(digits)-1},{k-1}) = {ans}."
            return question, make_numeric_options(ans, [12, -12, 24, -24, 36], rng), expl

    elif diff == "Hard":
        if v == 0:
            # Vowels always together
            word = rng.choice(["EQUATION", "DAUGHTER", "COMPUTER", "TRIANGLE", "SOFTWARE", "DATABASE", "PLATFORM", "ALGORITH", "ABSOLUTE", "TERMINAL"])
            # ensure unique letters
            while len(set(word)) != len(word):
                word = rng.choice(["EQUATION", "DAUGHTER", "COMPUTER", "TRIANGLE", "SOFTWARE", "TERMINAL"])
            vowels = [ch for ch in word if ch in "AEIOU"]
            nv = len(vowels)
            nc = len(word) - nv
            ans = math.factorial(nc + 1) * math.factorial(nv)
            question = f"In how many ways can the letters of the word '{word}' be arranged so that all vowels always stay together?"
            expl = f"Treat all {nv} vowels as 1 super-block alongside {nc} consonants => {nc+1} units -> ({nc+1})! ways. Vowels permute internally in {nv}! ways. Total = {nc+1}! × {nv}! = {ans}."
            return question, make_numeric_options(ans, [120, -120, 720, -720, 1440], rng), expl
        elif v == 1:
            # Never together (vowels or two people)
            n = rng.randint(5, 8)
            ans = math.factorial(n) - 2 * math.factorial(n - 1)
            n1, n2 = rng.sample(NAMES_ALL, 2)
            question = f"In how many ways can {n} students be seated in a row such that {n1} and {n2} NEVER sit next to each other?"
            expl = f"Total arrangements = {n}! = {math.factorial(n)}. Arrangements where they sit together = 2 × ({n}-1)! = {2*math.factorial(n-1)}. Never together = {n}! - 2({n-1})! = {ans}."
            return question, make_numeric_options(ans, [24, -24, 120, -120, 240], rng), expl
        elif v == 2:
            # At least k constraint in committee
            m = rng.randint(5, 8)
            w = rng.randint(4, 6)
            size = 4
            min_w = rng.choice([2, 3])
            ans = sum(math.comb(w, i) * math.comb(m, size - i) for i in range(min_w, min(w, size) + 1))
            question = f"A panel of {size} members is to be formed from {m} men and {w} women. How many panels include at least {min_w} women?"
            expl = f"Sum valid cases (k = {min_w} up to {min(w,size)}): Σ C({w},k)×C({m},{size}-k) = {ans}."
            return question, make_numeric_options(ans, [10, -10, 20, -20, 35], rng), expl
        else:
            # Grid shortest paths from (0,0) to (m,n)
            m = rng.randint(3, 6)
            n = rng.randint(3, 6)
            ans = math.comb(m + n, m)
            question = f"On a rectangular city grid, how many shortest paths exist from corner (0, 0) to corner ({m}, {n}) moving only East or North?"
            expl = f"Any shortest path requires {m} East steps and {n} North steps in any order: ({m+n})! / ({m}! × {n}!) = C({m+n}, {m}) = {ans}."
            return question, make_numeric_options(ans, [5, -5, 10, -10, 15], rng), expl

    else:  # Advanced
        if v == 0:
            # Stars and bars: positive vs non-negative integer solutions
            n_vars = rng.choice([3, 4])
            total = rng.randint(8, 16)
            pos = rng.choice([True, False])
            if pos:
                ans = math.comb(total - 1, n_vars - 1)
                cond = "positive integers"
                expl = f"Stars and bars for positive integers: C(n-1, r-1) = C({total-1}, {n_vars-1}) = {ans}."
            else:
                ans = math.comb(total + n_vars - 1, n_vars - 1)
                cond = "non-negative integers"
                expl = f"Stars and bars for non-negative integers: C(n+r-1, r-1) = C({total+n_vars-1}, {n_vars-1}) = {ans}."
            vars_str = " + ".join(f"x{i+1}" for i in range(n_vars))
            question = f"Find the number of solutions to the equation {vars_str} = {total} where all variables are {cond}."
            return question, make_numeric_options(ans, [5, -5, 10, -10, 15], rng), expl
        elif v == 1:
            # Rank of a word in dictionary (all distinct letters)
            word = rng.choice(["SMART", "BRAIN", "PRIME", "LOGIC", "TRAIN", "CLOUD", "STACK", "GRAPH", "POWER", "LIGHT", "FRAME", "STONE"])
            while len(set(word)) != len(word):
                word = rng.choice(["SMART", "BRAIN", "PRIME", "LOGIC"])
            rank = 1
            for i, ch in enumerate(word):
                smaller = sum(1 for c in word[i + 1:] if c < ch)
                rank += smaller * math.factorial(len(word) - 1 - i)
            question = f"If all permutations of the letters of the word '{word}' are arranged in alphabetical dictionary order, what is the rank of the word '{word}'?"
            expl = f"Count words starting with alphabetically smaller prefixes at each position: rank = {rank}."
            return question, make_numeric_options(rank, [2, -2, 6, -6, 12], rng), expl
        elif v == 2:
            # Triangles formed by n points with k collinear
            n = rng.randint(10, 15)
            k = rng.randint(4, 6)
            ans = math.comb(n, 3) - math.comb(k, 3)
            question = f"There are {n} points in a plane, out of which {k} are collinear and no other three are collinear. How many distinct triangles can be formed using these points?"
            expl = f"Total triplets = C({n},3) = {math.comb(n,3)}. Subtract collinear triplets C({k},3) = {math.comb(k,3)}. Valid triangles = {ans}."
            return question, make_numeric_options(ans, [4, -4, 10, -10, 15], rng), expl
        else:
            # Numbers > threshold formed from digits with 0 included
            digits = sorted(rng.sample([0, 1, 2, 3, 4, 5, 6, 7], 6))
            if 0 not in digits:
                digits[0] = 0
            thresh_lead = digits[2]
            thresh = thresh_lead * 1000
            valid_first = sum(1 for d in digits if d >= thresh_lead)
            ans = valid_first * math.perm(len(digits) - 1, 3)
            question = f"How many 4-digit numbers greater than {thresh} can be formed using the digits {{{', '.join(map(str, digits))}}} without repetition?"
            expl = f"Thousands digit must be ≥ {thresh_lead} ({valid_first} choices). Remaining 3 positions fill in P({len(digits)-1}, 3) ways. Total = {valid_first} × {math.perm(len(digits)-1, 3)} = {ans}."
            return question, make_numeric_options(ans, [12, -12, 24, -24, 36], rng), expl


def gen_algebra(diff, rng):
    v = rng.randint(0, 3)
    if diff == "Easy":
        if v == 0:
            # Linear equation / Ages
            k = rng.randint(2, 5)
            b_age = rng.randint(8, 22)
            a_age = k * b_age
            y = rng.randint(4, 10)
            tot_later = a_age + b_age + 2 * y
            n1, n2 = rng.sample(NAMES_ALL, 2)
            question = f"Currently, {n1}'s age is {k} times {n2}'s age. After {y} years, the sum of their ages will be {tot_later}. What is {n2}'s present age?"
            expl = f"Let {n2}'s age = x, {n1} = {k}x. ({k}x + {y}) + (x + {y}) = {tot_later} => {k+1}x = {tot_later - 2*y} => x = {b_age} years."
            return question, make_numeric_options(b_age, [2, -2, 4, -4, 6], rng, suffix=" years"), expl
        elif v == 1:
            # Solve 2 linear equations for x + y or x
            x_v = rng.randint(2, 12)
            y_v = rng.randint(2, 12)
            a1, b1 = rng.randint(2, 5), rng.randint(2, 5)
            a2, b2 = rng.randint(2, 5), rng.randint(2, 5)
            while a1 * b2 == a2 * b1:
                a2 += 1
            c1 = a1 * x_v + b1 * y_v
            c2 = a2 * x_v + b2 * y_v
            ans = x_v + y_v
            question = f"If {a1}x + {b1}y = {c1} and {a2}x + {b2}y = {c2}, find the value of (x + y)."
            expl = f"Solving the linear system gives x = {x_v} and y = {y_v}. Therefore x + y = {ans}."
            return question, make_numeric_options(ans, [1, -1, 2, -2, 3], rng), expl
        elif v == 2:
            # AP nth term
            a = rng.randint(3, 18)
            d = rng.randint(3, 9)
            n = rng.randint(12, 30)
            tn = a + (n - 1) * d
            question = f"Find the {n}th term of the arithmetic progression: {a}, {a+d}, {a+2*d}, {a+3*d}, ..."
            expl = f"First term a = {a}, common difference d = {d}. T_{n} = a + ({n}-1)d = {a} + {n-1}×{d} = {tn}."
            return question, make_numeric_options(tn, [d, -d, 2*d, -2*d, 5], rng), expl
        else:
            # Simple quadratic roots sum / product
            r1 = rng.randint(-6, 9)
            r2 = rng.randint(2, 10)
            b_coef = -(r1 + r2)
            c_coef = r1 * r2
            b_str = f"+ {b_coef}x" if b_coef >= 0 else f"- {abs(b_coef)}x"
            c_str = f"+ {c_coef}" if c_coef >= 0 else f"- {abs(c_coef)}"
            ask = rng.choice(["sum", "product"])
            ans = (r1 + r2) if ask == "sum" else (r1 * r2)
            question = f"Find the {ask} of the roots of the quadratic equation x² {b_str} {c_str} = 0."
            expl = f"For ax² + bx + c = 0, sum of roots = -b/a = {r1+r2}, product of roots = c/a = {r1*r2}."
            return question, make_numeric_options(ans, [1, 2, -1, 3, 4], rng), expl

    elif diff == "Medium":
        if v == 0:
            # x + 1/x = k => find x^2 + 1/x^2 or x^3 + 1/x^3
            k = rng.randint(3, 12)
            power = rng.choice([2, 3])
            if power == 2:
                ans = k * k - 2
                expl = f"(x + 1/x)² = x² + 1/x² + 2 = {k}² => x² + 1/x² = {k*k} - 2 = {ans}."
            else:
                ans = k ** 3 - 3 * k
                expl = f"x³ + 1/x³ = (x + 1/x)³ - 3(x + 1/x) = {k}³ - 3({k}) = {ans}."
            question = f"If x + 1/x = {k}, find the value of x^{power} + 1/x^{power}."
            return question, make_numeric_options(ans, [2, -2, 4, -4, 6], rng), expl
        elif v == 1:
            # Sum of first n terms of AP
            a = rng.randint(4, 15)
            d = rng.randint(2, 7)
            n = rng.randint(10, 24)
            s = n * (2 * a + (n - 1) * d) // 2
            question = f"Calculate the sum of the first {n} terms of the arithmetic progression {a}, {a+d}, {a+2*d}, ..."
            expl = f"S_n = (n/2)[2a + (n-1)d] = ({n}/2)[{2*a} + {n-1}×{d}] = {s}."
            return question, make_numeric_options(s, [n, -n, 20, -20, 40], rng), expl
        elif v == 2:
            # Logarithm evaluation
            b = rng.choice([2, 3, 5, 10])
            p1, p2 = rng.randint(2, 5), rng.randint(1, 3)
            val = (b ** p1) * (b ** p2)
            ans = p1 + p2
            question = f"Evaluate: log_{b}({b**p1}) + log_{b}({b**p2})."
            expl = f"Using log_b(x) + log_b(y) = log_b(xy): {p1} + {p2} = {ans}."
            return question, make_numeric_options(ans, [1, -1, 2, -2, 3], rng), expl
        else:
            # Two-digit number digit reversal
            t = rng.randint(2, 8)
            u = rng.randint(1, 9)
            while t == u:
                u = rng.randint(1, 9)
            num = 10 * t + u
            rev = 10 * u + t
            diff_d = abs(num - rev)
            sum_d = t + u
            more_less = "less" if rev < num else "more"
            question = f"The sum of the digits of a two-digit number is {sum_d}. If the digits are reversed, the new number is {diff_d} {more_less} than the original number. Find the original number."
            expl = f"Let number = 10x + y. x + y = {sum_d}, and (10x + y) - (10y + x) = {num - rev} => x - y = {t - u}. Solving gives x={t}, y={u} => {num}."
            return question, make_numeric_options(num, [9, -9, 18, -18, 10], rng), expl

    elif diff == "Hard":
        if v == 0:
            # Sum of squares of roots or reciprocal sum of roots
            r1 = rng.randint(2, 8)
            r2 = rng.randint(2, 8)
            b_c = -(r1 + r2)
            c_c = r1 * r2
            ans = r1**2 + r2**2
            question = f"If α and β are the roots of x² - {r1+r2}x + {c_c} = 0, find the value of α² + β²."
            expl = f"α + β = {r1+r2}, αβ = {c_c}. α² + β² = (α + β)² - 2αβ = {(r1+r2)**2} - {2*c_c} = {ans}."
            return question, make_numeric_options(ans, [2, -2, 4, -4, 6], rng), expl
        elif v == 1:
            # Infinite GP sum
            a = rng.randint(6, 24)
            r = Fraction(1, rng.choice([2, 3, 4, 5]))
            s_inf = Fraction(a, 1 - r)
            question = f"Find the sum to infinity of the geometric progression: {a}, {fmt_num(a*r)}, {fmt_num(a*r*r)}, ..."
            expl = f"First term a = {a}, common ratio r = {r}. Sum to infinity = a/(1 - r) = {a}/(1 - {r}) = {fmt_num(s_inf)}."
            return question, make_numeric_options(s_inf, [2, -2, 4, -4, 6], rng), expl
        elif v == 2:
            # Exponential equation a^(2x+k) = a^m
            b = rng.choice([2, 3, 5])
            p1 = rng.randint(2, 4)
            p2 = rng.randint(2, 4)
            c = rng.randint(1, 5)
            # (b^p1)^(x - c) = b^(p2 * m) -> solve for x cleanly
            x_ans = rng.randint(3, 9)
            rhs_exp = p1 * (x_ans - c)
            question = f"Solve for x: ({b**p1})^(x - {c}) = {b}^{rhs_exp}."
            expl = f"Express LHS in base {b}: {b}^({p1}(x - {c})) = {b}^{rhs_exp}. Equating exponents: {p1}(x - {c}) = {rhs_exp} => x - {c} = {rhs_exp//p1} => x = {x_ans}."
            return question, make_numeric_options(x_ans, [1, -1, 2, -2, 3], rng), expl
        else:
            # Discriminant for equal roots
            k_val = rng.randint(2, 9)
            a_c = rng.choice([1, 2, 3, 4])
            # a_c x^2 + b x + c = 0 equal roots -> b^2 = 4 a_c c
            c_c = rng.choice([1, 4, 9]) * a_c
            b_pos = int(math.isqrt(4 * a_c * c_c))
            question = f"For what positive value of k does the quadratic equation {a_c}x² + kx + {c_c} = 0 have real and equal roots?"
            expl = f"For equal roots, discriminant Δ = b² - 4ac = 0 => k² = 4×{a_c}×{c_c} = {4*a_c*c_c} => k = {b_pos}."
            return question, make_numeric_options(b_pos, [2, -2, 4, -4, 6], rng), expl

    else:  # Advanced
        if v == 0:
            # AM-GM minimum value of a*x + b/x
            c1 = rng.choice([4, 9, 16, 25])
            c2 = rng.choice([4, 9, 16, 25])
            # min of c1*x + c2/x for x > 0 is 2 * sqrt(c1 * c2)
            ans = 2 * int(math.isqrt(c1 * c2))
            question = f"For any positive real number x > 0, find the minimum possible value of the expression f(x) = {c1}x + {c2}/x."
            expl = f"By AM ≥ GM for positive terms: ({c1}x + {c2}/x) / 2 ≥ √({c1}x · {c2}/x) = √{c1*c2} = {int(math.isqrt(c1*c2))}. Minimum value = {ans}."
            return question, make_numeric_options(ans, [2, -2, 4, -4, 6], rng), expl
        elif v == 1:
            # Composite function or functional equation f(x) + 2f(1/x) = ...
            a, b = rng.randint(2, 6), rng.randint(3, 9)
            x0 = rng.randint(2, 5)
            # f(x) = a*x + b => ask f(f(x0))
            fx0 = a * x0 + b
            ffx0 = a * fx0 + b
            question = f"Given f(x) = {a}x + {b} and g(x) = x² - {x0}, find the value of f(g({x0+1}))."
            gval = (x0 + 1) ** 2 - x0
            ans = a * gval + b
            expl = f"First compute g({x0+1}) = ({x0+1})² - {x0} = {gval}. Then f({gval}) = {a}({gval}) + {b} = {ans}."
            return question, make_numeric_options(ans, [5, -5, 10, -10, a], rng), expl
        elif v == 2:
            # Sum of cubes of roots alpha^3 + beta^3
            r1 = rng.randint(2, 6)
            r2 = rng.randint(2, 6)
            s = r1 + r2
            p = r1 * r2
            ans = s**3 - 3 * p * s
            question = f"If α and β are the roots of x² - {s}x + {p} = 0, compute α³ + β³."
            expl = f"α + β = {s}, αβ = {p}. α³ + β³ = (α+β)³ - 3αβ(α+β) = {s}³ - 3({p})({s}) = {s**3} - {3*p*s} = {ans}."
            return question, make_numeric_options(ans, [10, -10, 20, -20, 30], rng), expl
        else:
            # Quadratic inequality count of integer solutions
            r1 = rng.randint(-4, 3)
            r2 = r1 + rng.randint(4, 9)
            b_c = -(r1 + r2)
            c_c = r1 * r2
            b_str = f"+ {b_c}x" if b_c >= 0 else f"- {abs(b_c)}x"
            c_str = f"+ {c_c}" if c_c >= 0 else f"- {abs(c_c)}"
            cnt = r2 - r1 + 1
            question = f"How many integer values of x satisfy the inequality x² {b_str} {c_str} ≤ 0?"
            expl = f"Factorizing gives (x - ({r1}))(x - ({r2})) ≤ 0, so {r1} ≤ x ≤ {r2}. Count of integers = {r2} - ({r1}) + 1 = {cnt}."
            return question, make_numeric_options(cnt, [1, -1, 2, -2, 3], rng), expl


def gen_geometry(diff, rng):
    v = rng.randint(0, 3)
    if diff == "Easy":
        if v == 0:
            l = rng.randint(12, 35)
            b = rng.randint(6, l - 2)
            area = l * b
            perim = 2 * (l + b)
            ask = rng.choice(["area", "perimeter"])
            if ask == "area":
                question = f"Find the area of a rectangle whose length is {l} cm and breadth is {b} cm."
                expl = f"Area = Length × Breadth = {l} × {b} = {area} cm²."
                return question, make_numeric_options(area, [10, -10, 20, -20, 30], rng, suffix=" cm²"), expl
            else:
                question = f"Find the perimeter of a rectangular plot of length {l} m and breadth {b} m."
                expl = f"Perimeter = 2 × (L + B) = 2 × ({l} + {b}) = {perim} m."
                return question, make_numeric_options(perim, [4, -4, 8, -8, 10], rng, suffix=" m"), expl
        elif v == 1:
            # Circle circumference/area with multiple of 7
            r = rng.choice([7, 14, 21, 28, 35])
            area = 22 * r * r // 7
            question = f"Find the area of a circle whose radius is {r} cm (take π = 22/7)."
            expl = f"Area = πr² = (22/7) × {r} × {r} = {area} cm²."
            return question, make_numeric_options(area, [44, -44, 88, -88, 154], rng, suffix=" cm²"), expl
        elif v == 2:
            # Right triangle area or hypotenuse
            k = rng.randint(1, 6)
            a, b, c = rng.choice([(3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25)])
            a, b, c = a * k, b * k, c * k
            question = f"The two perpendicular legs of a right-angled triangle measure {a} cm and {b} cm. Find the length of its hypotenuse."
            expl = f"By Pythagoras' theorem: √({a}² + {b}²) = √({a*a + b*b}) = {c} cm."
            return question, make_numeric_options(c, [2, -2, 4, -4, 5], rng, suffix=" cm"), expl
        else:
            # Cube volume/surface area
            side = rng.randint(4, 15)
            ask = rng.choice(["volume", "total surface area"])
            ans = side ** 3 if ask == "volume" else 6 * side * side
            unit = " cm³" if ask == "volume" else " cm²"
            question = f"Calculate the {ask} of a cube with edge length {side} cm."
            expl = f"{'Volume = a³' if ask == 'volume' else 'Total surface area = 6a²'} = {ans}{unit}."
            return question, make_numeric_options(ans, [12, -12, 24, -24, 36], rng, suffix=unit), expl

    elif diff == "Medium":
        if v == 0:
            # % change in area of rectangle or circle
            p1 = rng.choice([5, 10, 12, 15, 20, 25, 30, 35, 40, 50])
            p2 = rng.choice([5, 10, 12, 15, 20, 25, 30, 40])
            inc_area = p1 + p2 + Fraction(p1 * p2, 100)
            question = f"If the length of a rectangle is increased by {p1}% and its breadth is increased by {p2}%, by what percentage does its area increase?"
            expl = f"Successive area change = {p1} + {p2} + ({p1}×{p2})/100 = {fmt_num(inc_area)}%."
            return question, make_numeric_options(inc_area, [2, -2, 4, -4, 5], rng, suffix="%"), expl
        elif v == 1:
            # Wire bent from square/circle or trapezium area
            sub_v = rng.choice([0, 1])
            if sub_v == 0:
                r = 7 * rng.randint(1, 14)
                circ = 2 * 22 * r // 7
                side = Fraction(circ, 4)
                area_sq = side * side
                question = f"A circular wire of radius {r} cm is cut and rebent into the shape of a square. Find the area of the resulting square (take π = 22/7)."
                expl = f"Perimeter = 2πr = 2×(22/7)×{r} = {circ} cm. Square side = {circ}/4 = {fmt_num(side)} cm. Area = ({fmt_num(side)})² = {fmt_num(area_sq)} cm²."
                return question, make_numeric_options(area_sq, [20, -20, 44, -44, 60], rng, suffix=" cm²"), expl
            else:
                a_side = rng.randint(10, 35)
                b_side = rng.randint(a_side + 4, a_side + 24)
                h = rng.randint(6, 20)
                area_tr = Fraction((a_side + b_side) * h, 2)
                question = f"The parallel sides of a trapezium measure {a_side} cm and {b_side} cm, and the perpendicular distance between them is {h} cm. Find the area of the trapezium."
                expl = f"Area of trapezium = (1/2) × (sum of parallel sides) × height = (1/2) × ({a_side} + {b_side}) × {h} = {fmt_num(area_tr)} cm²."
                return question, make_numeric_options(area_tr, [12, -12, 24, -24, 30], rng, suffix=" cm²"), expl
        elif v == 2:
            # Longest pole in a room OR cuboid total surface area
            sub_v = rng.choice([0, 1])
            if sub_v == 0:
                k = rng.randint(1, 6)
                a, b, c = rng.choice([(3, 4, 12), (6, 8, 24), (8, 9, 12), (4, 12, 3), (2, 6, 9)])
                a, b, c = a * k, b * k, c * k
                diag = int(math.isqrt(a*a + b*b + c*c))
                question = f"Find the length of the longest rod that can fit inside a cuboid hall of dimensions {a} m × {b} m × {c} m."
                expl = f"Space diagonal = √({a}² + {b}² + {c}²) = √{a*a+b*b+c*c} = {diag} m."
                return question, make_numeric_options(diag, [1, -1, 2, -2, 3], rng, suffix=" m"), expl
            else:
                l = rng.randint(8, 22)
                b = rng.randint(5, l - 1)
                h = rng.randint(4, 14)
                tsa = 2 * (l * b + b * h + h * l)
                question = f"Find the total surface area of a closed cuboid box measuring {l} cm × {b} cm × {h} cm."
                expl = f"TSA = 2(lb + bh + hl) = 2({l*b} + {b*h} + {h*l}) = {tsa} cm²."
                return question, make_numeric_options(tsa, [16, -16, 24, -24, 40], rng, suffix=" cm²"), expl
        else:
            # Polygon angles OR circle sector arc length
            sub_v = rng.choice([0, 1])
            if sub_v == 0:
                n = rng.choice([5, 6, 8, 9, 10, 12, 15, 18, 20, 24])
                ask = rng.choice(["interior", "exterior"])
                if ask == "interior":
                    ans = Fraction((n - 2) * 180, n)
                    expl = f"Each interior angle = (n - 2)×180° / n = ({n-2}×180°)/{n} = {fmt_num(ans)}°."
                else:
                    ans = Fraction(360, n)
                    expl = f"Each exterior angle = 360° / n = 360° / {n} = {fmt_num(ans)}°."
                question = f"What is the measure of each {ask} angle of a regular {n}-sided polygon?"
                return question, make_numeric_options(ans, [5, -5, 10, -10, 15], rng, suffix="°"), expl
            else:
                r = 7 * rng.randint(1, 10)
                theta = rng.choice([30, 45, 60, 72, 90, 120, 135, 150])
                arc = Fraction(theta, 360) * 2 * 22 * r // 7
                question = f"Find the arc length of a sector of a circle with radius {r} cm and central angle {theta}° (take π = 22/7)."
                expl = f"Arc length = (θ/360°) × 2πr = ({theta}/360) × 2 × (22/7) × {r} = {fmt_num(arc)} cm."
                return question, make_numeric_options(arc, [2, -2, 4, -4, 7], rng, suffix=" cm"), expl

    elif diff == "Hard":
        if v == 0:
            # Sphere melted into small spheres / cylinder melted into cones
            r_big = rng.choice([6, 8, 9, 10, 12, 15])
            r_sm = rng.choice([x for x in [1, 2, 3, 5] if r_big % x == 0 and x < r_big])
            cnt = (r_big // r_sm) ** 3
            question = f"A solid metallic sphere of radius {r_big} cm is melted and recast into identical spherical pellets of radius {r_sm} cm. How many pellets can be formed?"
            expl = f"Number of pellets = (R/r)³ = ({r_big}/{r_sm})³ = {r_big//r_sm}³ = {cnt}."
            return question, make_numeric_options(cnt, [4, -4, 9, -9, 12], rng), expl
        elif v == 1:
            # Uniform path around a rectangular garden
            l = rng.randint(18, 45)
            b = rng.randint(12, l - 4)
            w = rng.choice([2, 3, 4])
            inside = rng.choice([True, False])
            if inside:
                path_area = l * b - (l - 2 * w) * (b - 2 * w)
                pos_str = "inside"
                expl = f"Outer area = {l}×{b} = {l*b}. Inner area = {l-2*w}×{b-2*w} = {(l-2*w)*(b-2*w)}. Path area = {path_area} m²."
            else:
                path_area = (l + 2 * w) * (b + 2 * w) - l * b
                pos_str = "outside"
                expl = f"Outer area = {l+2*w}×{b+2*w} = {(l+2*w)*(b+2*w)}. Garden area = {l*b}. Path area = {path_area} m²."
            question = f"A rectangular park is {l} m long and {b} m wide. A uniform path of width {w} m runs {pos_str} along its boundary. Calculate the area of the path."
            return question, make_numeric_options(path_area, [12, -12, 24, -24, 32], rng, suffix=" m²"), expl
        elif v == 2:
            # Rhombus area from perimeter and one diagonal
            k = rng.randint(1, 5)
            d1_half, d2_half, side = rng.choice([(3, 4, 5), (5, 12, 13), (8, 15, 17)])
            side *= k
            d1 = 2 * d1_half * k
            d2 = 2 * d2_half * k
            area = (d1 * d2) // 2
            perim = 4 * side
            question = f"The perimeter of a rhombus is {perim} cm and one of its diagonals measures {d1} cm. Find the area of the rhombus."
            expl = f"Side = {perim}/4 = {side} cm. Half-diagonals form a right triangle: half-d2 = √({side}² - {d1//2}²) = {d2//2} cm => d2 = {d2} cm. Area = (1/2)×{d1}×{d2} = {area} cm²."
            return question, make_numeric_options(area, [12, -12, 24, -24, 48], rng, suffix=" cm²"), expl
        else:
            # Cylinder curved surface area / volume ratio
            r = rng.choice([7, 14, 21])
            h = rng.randint(10, 28)
            vol = (22 * r * r * h) // 7
            csa = (2 * 22 * r * h) // 7
            question = f"A right circular cylinder has radius {r} cm and height {h} cm. Find its volume (take π = 22/7)."
            expl = f"Volume = πr²h = (22/7) × {r}² × {h} = {vol} cm³."
            return question, make_numeric_options(vol, [154, -154, 308, -308, 616], rng, suffix=" cm³"), expl

    else:  # Advanced
        if v == 0:
            # Cone volume or water level rise in cylindrical tank when sphere/cube immersed
            r_cyl = rng.choice([14, 21, 28])
            r_sph = rng.choice([7, 14])
            if r_sph >= r_cyl:
                r_sph = 7
            # 4/3 pi r_sph^3 = pi r_cyl^2 h => h = 4 * r_sph^3 / (3 * r_cyl^2)
            rise = Fraction(4 * (r_sph ** 3), 3 * (r_cyl ** 2))
            question = f"A solid sphere of radius {r_sph} cm is completely submerged in a cylindrical vessel of radius {r_cyl} cm partially filled with water. By how much does the water level rise?"
            expl = f"Volume displaced = (4/3)π({r_sph})³ = π({r_cyl})²h => h = 4×{r_sph**3} / (3×{r_cyl**2}) = {fmt_num(rise)} cm."
            return question, make_numeric_options(rise, [Fraction(1, 3), Fraction(2, 3), Fraction(1, 2), 1], rng, suffix=" cm"), expl
        elif v == 1:
            # Hollow pipe metal volume
            R = rng.choice([7, 14, 10.5])
            r_in = rng.choice([3.5, 7]) if R > 7 else 3.5
            h = rng.choice([14, 21, 28, 35])
            vol = Fraction(22, 7) * (Fraction(R)**2 - Fraction(r_in)**2) * h
            question = f"A hollow cylindrical metallic pipe is {h} cm long. Its outer radius is {R} cm and inner radius is {r_in} cm. Find the volume of metal used in making the pipe (π = 22/7)."
            expl = f"Volume = π(R² - r²)h = (22/7) × ({R}² - {r_in}²) × {h} = {fmt_num(vol)} cm³."
            return question, make_numeric_options(vol, [110, -110, 220, -220, 440], rng, suffix=" cm³"), expl
        elif v == 2:
            # Sector area or goat tethered to square/triangle corner
            side = rng.choice([14, 21, 28])
            rope = rng.choice([7, 14])
            if rope > side:
                rope = side
            # Grazing area inside corner of square = 1/4 * pi * rope^2
            area = Fraction(1, 4) * Fraction(22, 7) * rope * rope
            question = f"A horse is tied to a peg at one corner of a square grass field of side {side} m by a rope {rope} m long. Find the area of the field the horse can graze (π = 22/7)."
            expl = f"Inside a square corner (90°), the horse grazes a quarter circle of radius {rope} m. Area = (90°/360°) × (22/7) × {rope}² = {fmt_num(area)} m²."
            return question, make_numeric_options(area, [11, -11, 22, -22, 38.5], rng, suffix=" m²"), expl
        else:
            # Frustum of a cone volume
            R = rng.choice([6, 9, 12, 14])
            r = rng.choice([3, 4, 6, 7])
            if r >= R:
                r = R // 2
            h = rng.choice([7, 14, 21])
            vol = Fraction(1, 3) * Fraction(22, 7) * h * (R*R + r*r + R*r)
            question = f"A bucket is in the shape of a frustum of a cone of height {h} cm with top radius {R} cm and bottom radius {r} cm. Find its capacity (volume) taking π = 22/7."
            expl = f"Volume of frustum = (1/3)πh(R² + r² + Rr) = (1/3)(22/7)({h})({R*R} + {r*r} + {R*r}) = {fmt_num(vol)} cm³."
            return question, make_numeric_options(vol, [100, -100, 220, -220, 440], rng, suffix=" cm³"), expl


def gen_averages(diff, rng):
    v = rng.randint(0, 3)
    if diff == "Easy":
        if v == 0:
            nums = [rng.randint(15, 95) for _ in range(5)]
            tot = sum(nums)
            if tot % 5 != 0:
                nums[-1] += 5 - (tot % 5)
            avg = sum(nums) // 5
            question = f"Find the arithmetic average of the following five test scores: {', '.join(map(str, nums))}."
            expl = f"Average = ({' + '.join(map(str, nums))}) / 5 = {sum(nums)} / 5 = {avg}."
            return question, make_numeric_options(avg, [2, -2, 4, -4, 5], rng), expl
        elif v == 1:
            n = rng.choice([5, 7, 9, 11])
            mid = rng.randint(18, 65)
            kind = rng.choice(["consecutive natural", "consecutive even", "consecutive odd"])
            if kind == "consecutive even" and mid % 2 != 0:
                mid += 1
            if kind == "consecutive odd" and mid % 2 == 0:
                mid += 1
            step = 1 if kind == "consecutive natural" else 2
            largest = mid + (n // 2) * step
            question = f"The average of {n} {kind} numbers is {mid}. What is the largest of these numbers?"
            expl = f"For an odd count ({n}) of evenly spaced numbers, the average equals the middle term ({mid}). Largest = {mid} + {n//2}×{step} = {largest}."
            return question, make_numeric_options(largest, [step, -step, 2*step, -2*step, 6], rng), expl
        elif v == 2:
            n = rng.randint(10, 25)
            avg = rng.randint(25, 60)
            new_score = avg + (n + 1) * rng.randint(1, 4)
            new_avg = (n * avg + new_score) // (n + 1)
            question = f"The average marks of {n} students is {avg}. When one new student scoring {new_score} marks joins, what is the new average?"
            expl = f"New total = {n}×{avg} + {new_score} = {n*avg + new_score}. New average = {n*avg + new_score} / {n+1} = {new_avg}."
            return question, make_numeric_options(new_avg, [1, -1, 2, -2, 3], rng), expl
        else:
            n1, n2 = rng.randint(15, 35), rng.randint(15, 35)
            a1, a2 = rng.randint(45, 75), rng.randint(50, 85)
            tot = Fraction(n1 * a1 + n2 * a2, n1 + n2)
            question = f"Section A has {n1} students with an average score of {a1}, and Section B has {n2} students with an average score of {a2}. Find the combined average score."
            expl = f"Combined average = ({n1}×{a1} + {n2}×{a2}) / ({n1} + {n2}) = {n1*a1 + n2*a2} / {n1+n2} = {fmt_num(tot)}."
            return question, make_numeric_options(tot, [1, -1, 2, -2, 3], rng), expl

    elif diff == "Medium":
        if v == 0:
            # Replacing a member changes average
            n = rng.randint(8, 20)
            old_w = rng.randint(48, 72)
            inc = rng.choice([1, 1.5, 2, 2.5, 3])
            new_w = Fraction(old_w) + Fraction(n) * Fraction(str(inc))
            question = f"The average weight of {n} crew members increases by {inc} kg when a member weighing {old_w} kg is replaced by a new member. What is the weight of the new member?"
            expl = f"Total weight increase = {n} × {inc} = {fmt_num(Fraction(n)*Fraction(str(inc)))} kg. New member's weight = {old_w} + {fmt_num(Fraction(n)*Fraction(str(inc)))} = {fmt_num(new_w)} kg."
            return question, make_numeric_options(new_w, [2, -2, 4, -4, 6], rng, suffix=" kg"), expl
        elif v == 1:
            # Misread value correction
            n = rng.choice([10, 15, 20, 25, 30, 40])
            old_avg = rng.randint(45, 80)
            wrong = rng.randint(25, 65)
            correct = wrong + n * rng.randint(1, 3)
            new_avg = Fraction(n * old_avg - wrong + correct, n)
            question = f"The average marks of {n} students was calculated as {old_avg}. Later, it was found that a score of {correct} was misread as {wrong}. Find the correct average."
            expl = f"Net correction = +{correct - wrong}. Change in average = +{correct - wrong}/{n} = +{fmt_num(Fraction(correct-wrong, n))}. Correct average = {old_avg} + {fmt_num(Fraction(correct-wrong, n))} = {fmt_num(new_avg)}."
            return question, make_numeric_options(new_avg, [1, -1, 2, -2, 3], rng), expl
        elif v == 2:
            # Age of teacher / captain included
            n = rng.randint(18, 35)
            avg_s = rng.randint(12, 20)
            inc = rng.choice([1, 2])
            teacher_age = avg_s + (n + 1) * inc
            question = f"The average age of {n} students in a batch is {avg_s} years. When the mentor's age is included, the average increases by {inc} year(s). Find the mentor's age."
            expl = f"New average = {avg_s+inc}. Mentor's age = ({n+1}×{avg_s+inc}) - ({n}×{avg_s}) = {teacher_age} years."
            return question, make_numeric_options(teacher_age, [2, -2, 4, -4, 5], rng, suffix=" years"), expl
        else:
            # Family average age N years ago + baby born
            members = rng.choice([4, 5, 6])
            yrs_ago = rng.choice([3, 4, 5, 6])
            avg_then = rng.randint(20, 32)
            # Sum now of members + baby = members*(avg_then + yrs_ago) + baby_age
            baby_age = rng.randint(1, yrs_ago - 1)
            sum_now = members * (avg_then + yrs_ago) + baby_age
            if sum_now % (members + 1) == 0:
                avg_now = sum_now // (members + 1)
                question = f"{yrs_ago} years ago, the average age of a {members}-member family was {avg_then} years. A baby having been born, the present average age of the family (now {members+1} members) is {avg_now} years. What is the baby's present age?"
                expl = f"Current sum of original {members} members = {members}×({avg_then}+{yrs_ago}) = {members*(avg_then+yrs_ago)}. Current sum of all {members+1} = {members+1}×{avg_now} = {sum_now}. Baby's age = {sum_now - members*(avg_then+yrs_ago)} years."
                return question, make_numeric_options(baby_age, [1, 2, -1, 3], rng, suffix=" years"), expl
            else:
                # clean integer fallback
                avg_now = avg_then + yrs_ago - 3
                sum_now = (members + 1) * avg_now
                baby_age = sum_now - members * (avg_then + yrs_ago)
                if baby_age >= 1:
                    question = f"{yrs_ago} years ago, the average age of a {members}-member family was {avg_then} years. A baby having been born, the present average age of the family is {avg_now} years. Find the baby's age."
                    expl = f"Sum of {members} members today = {members*(avg_then+yrs_ago)}. Sum including baby = {(members+1)*avg_now}. Baby's age = {baby_age} years."
                    return question, make_numeric_options(baby_age, [1, 2, -1, 3], rng, suffix=" years"), expl
                # Else batting average
                n_in = rng.randint(10, 18)
                old_a = rng.randint(30, 50)
                inc_a = rng.randint(2, 4)
                score_n = old_a + (n_in + 1) * inc_a
                question = f"A cricketer has a certain average for {n_in} innings. In the {n_in+1}th inning, he scores {score_n} runs and raises his average by {inc_a}. Find his new average."
                expl = f"New average = {score_n} - {n_in}×{inc_a} = {old_a + inc_a}."
                return question, make_numeric_options(old_a + inc_a, [2, -2, 4, -4, 5], rng), expl

    elif diff == "Hard":
        if v == 0:
            # Cricket batting average: after nth inning
            n_prev = rng.randint(11, 22)
            inc = rng.choice([2, 3, 4])
            new_avg = rng.randint(35, 65)
            runs = new_avg + n_prev * inc
            question = f"A batsman had an average over {n_prev} innings. In his {n_prev+1}th inning, he scored {runs} runs, thereby increasing his average by {inc} runs. What is his new batting average?"
            expl = f"Let old average = A. {n_prev}A + {runs} = ({n_prev+1})(A + {inc}) => A = {runs} - ({n_prev+1})×{inc} = {new_avg - inc}. New average = {new_avg}."
            return question, make_numeric_options(new_avg, [2, -2, 3, -3, 5], rng), expl
        elif v == 1:
            # Overlapping subset averages (e.g. first 5 & last 5 of 9 numbers)
            k = rng.choice([4, 5, 6])
            n = 2 * k - 1
            avg_all = rng.randint(25, 55)
            avg_first = avg_all - rng.randint(2, 6)
            avg_last = avg_all + rng.randint(3, 8)
            mid_val = k * avg_first + k * avg_last - n * avg_all
            question = f"The average of {n} observations is {avg_all}. The average of the first {k} observations is {avg_first} and that of the last {k} observations is {avg_last}. Find the {k}th (middle) observation."
            expl = f"Middle term = Sum(first {k}) + Sum(last {k}) - Total = {k}×{avg_first} + {k}×{avg_last} - {n}×{avg_all} = {mid_val}."
            return question, make_numeric_options(mid_val, [3, -3, 5, -5, 8], rng), expl
        elif v == 2:
            # Temperature Mon-Thu vs Tue-Fri
            mon_thu = rng.randint(34, 42)
            tue_fri = mon_thu + rng.choice([-2, -1, 1, 2, 3])
            mon = rng.randint(32, 40)
            fri = mon + 4 * (tue_fri - mon_thu)
            question = f"The average temperature from Monday to Thursday was {mon_thu}°C, and from Tuesday to Friday was {tue_fri}°C. If Monday's temperature was {mon}°C, find Friday's temperature."
            expl = f"Fri - Mon = 4×({tue_fri} - {mon_thu}) = {4*(tue_fri-mon_thu)}°C. Thus Friday = {mon} + {4*(tue_fri-mon_thu)} = {fri}°C."
            return question, make_numeric_options(fri, [2, -2, 4, -4, 6], rng, suffix="°C"), expl
        else:
            # Group removal & addition
            n = rng.randint(15, 30)
            avg = rng.randint(40, 70)
            # Exclude highest & lowest
            rem_avg = avg - rng.choice([1, 2])
            sum_hl = n * avg - (n - 2) * rem_avg
            diff_hl = rng.randint(10, 30)
            if (sum_hl + diff_hl) % 2 != 0:
                diff_hl += 1
            highest = (sum_hl + diff_hl) // 2
            question = f"The average score of {n} candidates is {avg}. When the highest and lowest scores are excluded, the average of the remaining {n-2} candidates drops to {rem_avg}. If the difference between the highest and lowest scores is {diff_hl}, find the highest score."
            expl = f"Sum(High + Low) = {n}×{avg} - {n-2}×{rem_avg} = {sum_hl}. Given High - Low = {diff_hl}, High = ({sum_hl} + {diff_hl})/2 = {highest}."
            return question, make_numeric_options(highest, [4, -4, 8, -8, 10], rng), expl

    else:  # Advanced
        if v == 0:
            # Bowling average improvement
            old_avg = rng.choice([12.4, 14.5, 16.2, 24.8])
            # Better exact integer math:
            # Suppose old_avg = 12.4 = 62/5, takes 5 wickets for 26 runs -> new avg = 12.0
            # Let's parameterize with exact Fraction!
            w_new = rng.choice([4, 5, 6])
            runs_new = rng.randint(18, 35)
            new_avg = rng.randint(12, 24)
            # (W * old_avg + runs_new) / (W + w_new) = new_avg
            # Choose W first, old_avg = new_avg + delta
            delta = Fraction(rng.choice([2, 3, 4]), 5)
            old_avg_f = new_avg + delta
            # W * delta = w_new * new_avg - runs_new
            # Pick W divisible by 5
            W = rng.randint(8, 25) * 5
            diff_r = int(W * delta)
            runs_new = w_new * new_avg - diff_r
            if runs_new >= 5:
                question = f"A bowler's bowling average was {float(old_avg_f):.2f} runs per wicket. In his next match he takes {w_new} wickets for {runs_new} runs, improving (decreasing) his average by {float(delta):.2f}. How many wickets had he taken before this match?"
                expl = f"Let prior wickets = W. W×{float(old_avg_f):.2f} + {runs_new} = (W + {w_new})×{new_avg} => {float(delta):.2f}W = {w_new*new_avg - runs_new} => W = {W} wickets."
                return question, make_numeric_options(W, [5, -5, 10, -10, 15], rng), expl
            else:
                # Weighted multi-group average with ratio
                r1, r2, r3 = rng.choice([(2, 3, 5), (3, 4, 3), (1, 2, 2)])
                a1, a2, a3 = rng.randint(50, 70), rng.randint(60, 80), rng.randint(70, 95)
                tot_w = Fraction(r1 * a1 + r2 * a2 + r3 * a3, r1 + r2 + r3)
                question = f"Three sections have student counts in the ratio {r1}:{r2}:{r3} and average scores {a1}, {a2}, and {a3} respectively. Find the overall weighted average score."
                expl = f"Weighted average = ({r1}×{a1} + {r2}×{a2} + {r3}×{a3}) / ({r1}+{r2}+{r3}) = {fmt_num(tot_w)}."
                return question, make_numeric_options(tot_w, [2, -2, 4, -4, 5], rng), expl
        elif v == 1:
            # Hostel mess expense problem
            n = rng.choice([25, 30, 35, 40, 45])
            inc_n = rng.choice([5, 7, 10, 15])
            dec_avg = rng.choice([1, 2, 3])
            inc_exp = rng.randint(20, 80)
            # (n + inc_n)(A - dec_avg) = nA + inc_exp => inc_n*A = (n+inc_n)*dec_avg + inc_exp
            rhs = (n + inc_n) * dec_avg + inc_exp
            if rhs % inc_n != 0:
                inc_exp += inc_n - (rhs % inc_n)
                rhs = (n + inc_n) * dec_avg + inc_exp
            orig_avg = rhs // inc_n
            orig_total = n * orig_avg
            question = f"There are {n} students in a hostel. When {inc_n} more students join, total daily mess expenses increase by ₹{inc_exp}, while the average expenditure per student drops by ₹{dec_avg}. Find the original total mess expenditure."
            expl = f"Let original average = A. ({n+inc_n})(A - {dec_avg}) = {n}A + {inc_exp} => {inc_n}A = {rhs} => A = ₹{orig_avg}. Original total = {n}×{orig_avg} = ₹{orig_total}."
            return question, make_numeric_options(orig_total, [50, -50, 100, -100, 150], rng, prefix="₹"), expl
        elif v == 2:
            # Mean of squares or n numbers after excluding/multiplying
            n = rng.randint(12, 30)
            a = rng.randint(20, 50)
            m = rng.choice([2, 3, 4])
            k = rng.randint(3, 12)
            ans = m * a + k
            question = f"The average of {n} numbers is {a}. If each number is first multiplied by {m} and then {k} is added to every number, what is the new average?"
            expl = f"Linear transformations scale and shift the arithmetic mean identically: New average = ({m} × {a}) + {k} = {ans}."
            return question, make_numeric_options(ans, [k, -k, m, -m, 10], rng), expl
        else:
            # Average of N numbers is M; two numbers replaced or one omitted
            n = rng.choice([10, 12, 15, 20])
            avg = rng.randint(30, 60)
            k = rng.choice([3, 4, 5])
            drop = rng.randint(2, 6)
            sub_avg = Fraction(n * avg - k * (avg + (n - k) * Fraction(drop, k)), n - k)
            # Cleaner: average of first k is A1, remaining n-k average? No, already did.
            # Harmonic mean of 3 equal distances
            s1, s2, s3 = rng.choice([(10, 20, 30), (20, 30, 60), (15, 20, 30), (12, 24, 36), (30, 40, 60)])
            hm = Fraction(3, Fraction(1, s1) + Fraction(1, s2) + Fraction(1, s3))
            question = f"A courier drone covers three equal stretches of a route at speeds of {s1} km/hr, {s2} km/hr, and {s3} km/hr respectively. Compute its overall average speed."
            expl = f"For 3 equal distances, average speed is harmonic mean: 3 / (1/{s1} + 1/{s2} + 1/{s3}) = {fmt_num(hm)} km/hr."
            return question, make_numeric_options(hm, [2, -2, 4, -4, 5], rng, suffix=" km/hr"), expl


def gen_mixtures(diff, rng):
    v = rng.randint(0, 3)
    if diff == "Easy":
        if v == 0:
            r1, r2 = rng.choice([(3, 2), (4, 1), (7, 3), (5, 4), (3, 1), (5, 2), (5, 3), (7, 5)])
            mult = rng.randint(4, 18)
            vol = (r1 + r2) * mult
            milk = r1 * mult
            water = r2 * mult
            add_w = rng.choice([4, 5, 6, 8, 10, 12, 15, 20])
            new_w = water + add_w
            g = math.gcd(milk, new_w)
            ans_s = f"{milk//g}:{new_w//g}"
            question = f"A {vol}-liter mixture contains milk and water in the ratio {r1}:{r2}. If {add_w} liters of water is added, what is the new ratio of milk to water?"
            expl = f"Initial milk = {milk} L, water = {water} L. New water = {water}+{add_w} = {new_w} L. New ratio = {milk}:{new_w} = {ans_s}."
            dists = [f"{new_w//g}:{milk//g}", f"{r1}:{r2+1}", f"{milk//g+1}:{new_w//g}", f"{milk//g}:{new_w//g+1}"]
            return question, make_options(ans_s, dists, rng), expl
        elif v == 1:
            # Alligation basic ratio
            c1 = rng.randint(20, 45)
            c2 = c1 + rng.randint(15, 35)
            cm = rng.randint(c1 + 4, c2 - 4)
            d1, d2 = c2 - cm, cm - c1
            g = math.gcd(d1, d2)
            ans_s = f"{d1//g}:{d2//g}"
            question = f"In what ratio must a grocer mix two varieties of rice costing ₹{c1}/kg and ₹{c2}/kg so as to get a mixture worth ₹{cm}/kg?"
            expl = f"By rule of alligation: Ratio = ({c2} - {cm}) : ({cm} - {c1}) = {d1} : {d2} = {ans_s}."
            dists = [f"{d2//g}:{d1//g}", f"{c1}:{c2}", f"{d1//g+1}:{d2//g}", f"{d1//g}:{d2//g+1}"]
            return question, make_options(ans_s, dists, rng), expl
        elif v == 2:
            # Weighted average concentration
            v1 = rng.choice([10, 20, 30, 40])
            c1 = rng.choice([20, 30, 40, 50])
            v2 = rng.choice([10, 20, 30, 50])
            c2 = rng.choice([40, 60, 70, 80])
            res_c = Fraction(v1 * c1 + v2 * c2, v1 + v2)
            question = f"{v1} liters of a {c1}% sugar solution is mixed with {v2} liters of a {c2}% sugar solution. Find the percentage concentration of sugar in the resulting mixture."
            expl = f"Total sugar = ({v1}×{c1} + {v2}×{c2})/100 = {fmt_num(Fraction(v1*c1+v2*c2, 100))} L in {v1+v2} L. Concentration = {fmt_num(res_c)}%."
            return question, make_numeric_options(res_c, [2, -2, 4, -4, 5], rng, suffix="%"), expl
        else:
            # Adding pure water to alcohol solution
            vol = rng.choice([20, 30, 40, 50])
            alc_p = rng.choice([20, 25, 30, 40, 50])
            add_w = rng.choice([10, 15, 20, 25])
            new_p = Fraction(vol * alc_p, vol + add_w)
            question = f"{add_w} liters of water is added to {vol} liters of a {alc_p}% alcohol solution. What is the new percentage of alcohol?"
            expl = f"Alcohol volume = {alc_p}% of {vol} = {vol*alc_p/100} L. New total volume = {vol+add_w} L. New % = ({vol*alc_p}/{vol+add_w}) = {fmt_num(new_p)}%."
            return question, make_numeric_options(new_p, [2, -2, 4, -4, 5], rng, suffix="%"), expl

    elif diff == "Medium":
        if v == 0:
            # Water added to reach target ratio
            a1, b1 = rng.choice([(3, 1), (4, 1), (5, 2), (7, 3), (3, 2), (5, 3), (7, 2)])
            mult = rng.randint(4, 16)
            vol = (a1 + b1) * mult
            milk = a1 * mult
            water = b1 * mult
            a2, b2 = a1, b1 + rng.randint(1, 4)
            # milk / (water + x) = a2 / b2
            x = Fraction(milk * b2, a2) - water
            question = f"In a {vol}-liter mixture, the ratio of milk to water is {a1}:{b1}. How many liters of water must be added to make this ratio {a2}:{b2}?"
            expl = f"Milk = {milk} L, Water = {water} L. Keeping milk constant: {milk}/({water} + x) = {a2}/{b2} => x = {fmt_num(x)} liters."
            return question, make_numeric_options(x, [2, -2, 4, -4, 5], rng, suffix=" L"), expl
        elif v == 1:
            # Mixing + selling at SP to gain p%
            c1 = rng.randint(30, 60)
            c2 = c1 + rng.randint(20, 40)
            p_gain = rng.choice([10, 20, 25])
            cm = rng.randint(c1 + 5, c2 - 5)
            sp = Fraction(cm * (100 + p_gain), 100)
            d1, d2 = c2 - cm, cm - c1
            g = math.gcd(d1, d2)
            ans_s = f"{d1//g}:{d2//g}"
            question = f"In what ratio must tea costing ₹{c1}/kg be mixed with tea costing ₹{c2}/kg so that selling the mixture at ₹{fmt_num(sp)}/kg yields a {p_gain}% profit?"
            expl = f"Mean CP = SP×100/(100+{p_gain}) = ₹{cm}/kg. By alligation: ({c2}-{cm}) : ({cm}-{c1}) = {d1}:{d2} = {ans_s}."
            dists = [f"{d2//g}:{d1//g}", f"{d1//g+1}:{d2//g}", f"{d1//g}:{d2//g+1}", f"{c1}:{c2}"]
            return question, make_options(ans_s, dists, rng), expl
        elif v == 2:
            # Selling diluted milk at cost price -> water % or ratio
            gain_p = rng.choice([10, 12.5, 20, 25, 40, 50])
            # Water:Milk = gain_p : 100
            f_g = Fraction(str(gain_p)) / 100
            ans_s = f"{f_g.numerator}:{f_g.denominator}"
            question = f"A milkman sells diluted milk at cost price and thereby gains {gain_p}%. Find the ratio of water to milk in the mixture."
            expl = f"Since water costs ₹0 and sells at milk's CP, Gain% = (Water / Milk)×100. Therefore Water : Milk = {gain_p} : 100 = {ans_s}."
            dists = [f"{f_g.denominator}:{f_g.numerator}", f"{f_g.numerator}:{f_g.numerator + f_g.denominator}", f"{f_g.numerator+1}:{f_g.denominator}", f"1:{f_g.denominator+1}"]
            return question, make_options(ans_s, dists, rng), expl
        else:
            # Evaporation of water increases salt %
            vol = rng.choice([40, 50, 60, 80, 100])
            p1 = rng.choice([5, 6, 8, 10, 12])
            p2 = p1 * rng.choice([2, 3])
            if p2 >= 50:
                p2 = p1 * 2
            # Salt = vol * p1/100 = (vol - x) * p2/100 => x = vol * (1 - p1/p2)
            evap = Fraction(vol * (p2 - p1), p2)
            question = f"{vol} liters of a {p1}% salt solution is heated to evaporate pure water until the salt concentration rises to {p2}%. How many liters of water must evaporate?"
            expl = f"Salt remains constant: {p1}% of {vol} = {p2}% of ({vol} - x) => {vol} - x = {vol*p1//p2} => x = {fmt_num(evap)} liters."
            return question, make_numeric_options(evap, [4, -4, 8, -8, 10], rng, suffix=" L"), expl

    elif diff == "Hard":
        if v == 0:
            # Repeated replacement: V0 * (1 - y/V0)^n
            v0 = rng.choice([40, 50, 60, 80, 100])
            y = rng.choice([x for x in [4, 5, 8, 10, 20] if v0 % x == 0 and x < v0 // 2])
            n = rng.choice([2, 3])
            rem = Fraction(v0) * (Fraction(v0 - y, v0) ** n)
            question = f"A container initially holds {v0} liters of pure milk. {y} liters of milk is drawn out and replaced with water. This operation is performed {n} times in total. How much pure milk remains in the container?"
            expl = f"Remaining milk = V₀(1 - y/V₀)ⁿ = {v0} × (1 - {y}/{v0})^{n} = {v0} × ({Fraction(v0-y, v0)})^{n} = {fmt_num(rem)} liters."
            return question, make_numeric_options(rem, [2, -2, 4, -4, 6], rng, suffix=" L"), expl
        elif v == 1:
            # Find initial volume V0 given repeated replacement ratio
            r_num = rng.choice([9, 16, 25, 36, 49, 64, 81])
            den = rng.choice([16, 25, 49, 64, 100])
            while r_num >= den:
                r_num = 9
                den = 25
            sqrt_n = int(math.isqrt(r_num))
            sqrt_d = int(math.isqrt(den))
            # (1 - y/V)^2 = r_num/den => y/V = (sqrt_d - sqrt_n)/sqrt_d
            y_step = rng.randint(1, 3) * (sqrt_d - sqrt_n)
            v0 = y_step * sqrt_d // (sqrt_d - sqrt_n)
            question = f"From a cask full of wine, {y_step} liters are drawn out and replaced with water. The operation is performed once more (total 2 times). The ratio of wine left to the initial wine (total capacity) becomes {r_num}:{den}. Find the capacity of the cask."
            expl = f"(1 - {y_step}/V)² = {r_num}/{den} => 1 - {y_step}/V = {sqrt_n}/{sqrt_d} => {y_step}/V = {sqrt_d-sqrt_n}/{sqrt_d} => V = {v0} liters."
            return question, make_numeric_options(v0, [4, -4, 8, -8, 10], rng, suffix=" L"), expl
        elif v == 2:
            # Draw out X liters of mixture and replace with water to invert/change ratio
            a1, b1 = rng.choice([(4, 1), (3, 1), (5, 3), (7, 5)])
            # Let initial volume be V, draw out y liters and replace with water -> ratio becomes a2:b2
            k = rng.randint(4, 10)
            milk0, water0 = a1 * k, b1 * k
            v0 = milk0 + water0
            y = a1 + b1  # draw out one full ratio unit so milk_drawn = a1, water_drawn = b1
            milk1 = milk0 - a1
            water1 = water0 - b1 + y
            g = math.gcd(milk1, water1)
            a2, b2 = milk1 // g, water1 // g
            question = f"A jar contains a mixture of A and B in the ratio {a1}:{b1}. When {y} liters of mixture are drawn off and replaced with B, the ratio becomes {a2}:{b2}. How many liters of liquid A were initially in the jar?"
            expl = f"Let initial amounts be {a1}x and {b1}x. Removing {y} L removes {a1} L of A and {b1} L of B. Adding {y} L of B gives ({a1}x-{a1}) / ({b1}x-{b1}+{y}) = {a2}/{b2} => x = {k}. Initial A = {a1}×{k} = {milk0} L."
            return question, make_numeric_options(milk0, [4, -4, 8, -8, 12], rng, suffix=" L"), expl
        else:
            # Ratio in which two alloys A and B are mixed to yield target alloy
            a1, b1 = rng.choice([(1, 3), (2, 5), (3, 7), (1, 4)])
            a2, b2 = rng.choice([(5, 2), (7, 3), (4, 1), (3, 2)])
            # Mix m:n to get target
            m, n = rng.choice([(1, 2), (2, 1), (3, 2), (2, 3), (3, 4)])
            f1 = Fraction(a1, a1 + b1)
            f2 = Fraction(a2, a2 + b2)
            fm = Fraction(m * f1 + n * f2, m + n)
            target_s = f"{fm.numerator}:{fm.denominator - fm.numerator}"
            ans_s = f"{m}:{n}"
            question = f"Alloy P contains copper and zinc in ratio {a1}:{b1}, and Alloy Q contains them in ratio {a2}:{b2}. In what ratio should P and Q be mixed to produce a new alloy with copper and zinc in ratio {target_s}?"
            expl = f"Copper fractions: P={f1}, Q={f2}, Target={fm}. By alligation: |{f2}-{fm}| : |{fm}-{f1}| = {ans_s}."
            dists = [f"{n}:{m}", f"{m+1}:{n}", f"{m}:{n+1}", f"{a1+a2}:{b1+b2}"]
            return question, make_options(ans_s, dists, rng), expl

    else:  # Advanced
        if v == 0:
            # 3-ingredient mixing (find ratio or price)
            p1, p2, p3 = rng.choice([(20, 30, 50), (30, 45, 70), (25, 40, 65), (40, 60, 90), (24, 36, 60), (35, 50, 80), (18, 28, 48)])
            w1, w2, w3 = rng.choice([(2, 3, 5), (3, 4, 3), (1, 2, 3), (2, 5, 3), (1, 3, 4), (3, 5, 2), (4, 3, 3)])
            pm = Fraction(p1 * w1 + p2 * w2 + p3 * w3, w1 + w2 + w3)
            question = f"Three grades of coffee priced at ₹{p1}/kg, ₹{p2}/kg, and ₹{p3}/kg are blended in the weight ratio {w1}:{w2}:{w3}. Find the cost per kg of the resulting blend."
            expl = f"Weighted average cost = ({p1}×{w1} + {p2}×{w2} + {p3}×{w3}) / ({w1}+{w2}+{w3}) = ₹{fmt_num(pm)}/kg."
            return question, make_numeric_options(pm, [2, -2, 4, -4, 5], rng, prefix="₹", suffix="/kg"), expl
        elif v == 1:
            # Unequal replacement volumes in successive steps
            v0 = rng.choice([50, 60, 80, 100])
            y1 = rng.choice([5, 10, 12, 15])
            y2 = rng.choice([8, 10, 15, 20])
            while y1 >= v0 // 2 or y2 >= v0 // 2:
                y1, y2 = 5, 10
            rem = Fraction(v0) * Fraction(v0 - y1, v0) * Fraction(v0 - y2, v0)
            question = f"A vat contains {v0} liters of pure acid. First {y1} liters are removed and replaced with water; then {y2} liters of the mixture are removed and replaced with water. Find the quantity of pure acid remaining."
            expl = f"Acid left = {v0} × (1 - {y1}/{v0}) × (1 - {y2}/{v0}) = {v0} × {Fraction(v0-y1,v0)} × {Fraction(v0-y2,v0)} = {fmt_num(rem)} liters."
            return question, make_numeric_options(rem, [2, -2, 4, -4, 6], rng, suffix=" L"), expl
        elif v == 2:
            # Find how many times replacement occurred
            base_pairs = [(100, 20), (80, 20), (60, 15), (50, 10), (40, 10), (90, 30), (120, 24), (75, 15), (150, 30), (64, 16), (81, 27), (125, 25)]
            v0, y = rng.choice(base_pairs)
            n = rng.choice([2, 3, 4])
            rem = Fraction(v0) * (Fraction(v0 - y, v0) ** n)
            question = f"A vessel has {v0} liters of pure spirit. Every day {y} liters are drawn off and replaced by water. After how many days does the remaining spirit equal {fmt_num(rem)} liters?"
            expl = f"{v0} × (1 - {y}/{v0})ⁿ = {fmt_num(rem)} => ({Fraction(v0-y, v0)})ⁿ = {Fraction(rem, v0)} => n = {n} days."
            return question, make_numeric_options(n, [1, -1, 2, 3], rng, suffix=" days"), expl
        else:
            # Two vessels A and B poured back-and-forth (swap)
            va = rng.choice([40, 50, 60, 80])
            vb = rng.choice([40, 50, 60, 80])
            x = rng.choice([10, 15, 20])
            # Pour x of Milk from A to B (water), then x from B back to A -> Milk in B vs Water in A
            # Fun invariant: Milk in B == Water in A! Let's compute exact fraction of Milk in A after swap:
            milk_in_b = Fraction(x * vb, vb + x)
            water_in_a = milk_in_b
            question = f"Vessel A holds {va} L of pure milk and Vessel B holds {vb} L of pure water. First, {x} L is transferred from A to B and mixed thoroughly; then {x} L of the mixture is transferred back from B to A. Find the amount of water now in Vessel A."
            expl = f"After pouring {x} L milk into B, B has {vb} L water + {x} L milk (fraction of water = {vb}/{vb+x}). Pouring {x} L back transfers {x} × ({vb}/{vb+x}) = {fmt_num(water_in_a)} L of water into A."
            return question, make_numeric_options(water_in_a, [1, -1, 2, -2, 3], rng, suffix=" L"), expl


def gen_di(diff, rng):
    """Generates clean Data Interpretation tables, bar/line/pie summaries, and missing-data tables."""
    v = rng.randint(0, 3)
    comps = rng.sample(["Alpha", "Beta", "Gamma", "Delta", "Epsilon", "Omega"], 4)
    if diff == "Easy":
        # 4x3 Table sum / difference / max
        y1, y2, y3 = 2022, 2023, 2024
        rows = {c: [rng.randint(8, 30) * 10 for _ in range(3)] for c in comps}
        table = "\n".join(
            ["Company | 2022 | 2023 | 2024"] +
            [f"{c:7s} | {vals[0]:4d} | {vals[1]:4d} | {vals[2]:4d}" for c, vals in rows.items()]
        )
        if v == 0:
            col = rng.choice([0, 1, 2])
            yr = [y1, y2, y3][col]
            ans = sum(vals[col] for vals in rows.values())
            question = f"Data Table (Revenue in ₹ Lakhs):\n{table}\n\nWhat was the combined revenue of all four companies in {yr}?"
            expl = f"Sum for {yr} = {' + '.join(str(vals[col]) for vals in rows.values())} = ₹{ans} Lakhs."
            return question, make_numeric_options(ans, [20, -20, 40, -40, 50], rng, prefix="₹", suffix=" Lakhs"), expl
        elif v == 1:
            tc = rng.choice(comps)
            ans = sum(rows[tc])
            question = f"Data Table (Units Sold):\n{table}\n\nFind the total units sold by {tc} across all three years."
            expl = f"Total for {tc} = {' + '.join(map(str, rows[tc]))} = {ans} units."
            return question, make_numeric_options(ans, [10, -10, 20, -20, 30], rng, suffix=" units"), expl
        elif v == 2:
            c1, c2 = rng.sample(comps, 2)
            col = rng.choice([0, 1, 2])
            yr = [y1, y2, y3][col]
            ans = abs(rows[c1][col] - rows[c2][col])
            question = f"Data Table (Sales in Thousands):\n{table}\n\nWhat is the positive difference between the sales of {c1} and {c2} in {yr}?"
            expl = f"In {yr}, {c1} = {rows[c1][col]}k and {c2} = {rows[c2][col]}k. Difference = |{rows[c1][col]} - {rows[c2][col]}| = {ans}k."
            return question, make_numeric_options(ans, [10, -10, 20, -20, 30], rng, suffix="k"), expl
        else:
            # Pie chart distribution
            tot = rng.choice([2000, 4000, 5000, 8000, 10000])
            pcts = [25, 20, 30, 15, 10]
            rng.shuffle(pcts)
            depts = ["R&D", "Marketing", "Operations", "HR", "IT"]
            chart = ", ".join(f"{d}: {p}%" for d, p in zip(depts, pcts))
            pick = rng.randint(0, 4)
            ans = tot * pcts[pick] // 100
            question = f"Pie Chart (Total Annual Budget = ₹{tot}k): {chart}.\n\nHow much budget is allocated to {depts[pick]}?"
            expl = f"{pcts[pick]}% of ₹{tot}k = ₹{ans}k."
            return question, make_numeric_options(ans, [50, -50, 100, -100, 200], rng, prefix="₹", suffix="k"), expl

    elif diff == "Medium":
        if v == 0:
            # Percentage growth from year A to year B
            rows = {c: [rng.choice([100, 120, 150, 160, 200, 250]), rng.choice([150, 180, 210, 240, 300])] for c in comps}
            tc = rng.choice(comps)
            if rows[tc][1] == rows[tc][0]:
                rows[tc][1] += 30
            pct = Fraction((rows[tc][1] - rows[tc][0]) * 100, rows[tc][0])
            table = "\n".join(["Firm | 2023 | 2024"] + [f"{c:7s} | {v[0]:4d} | {v[1]:4d}" for c, v in rows.items()])
            word = "increase" if pct > 0 else "decrease"
            question = f"Bar Graph Data (Exports in $M):\n{table}\n\nWhat is the percentage {word} in {tc}'s exports from 2023 to 2024?"
            expl = f"Change = {rows[tc][1]} - {rows[tc][0]} = {rows[tc][1]-rows[tc][0]}. % change = ({abs(rows[tc][1]-rows[tc][0])}/{rows[tc][0]}) × 100 = {fmt_num(abs(pct))}%."
            return question, make_numeric_options(abs(pct), [2, -2, 5, -5, 10], rng, suffix="%"), expl
        elif v == 1:
            # Missing value X in table
            vals = [rng.randint(10, 30) * 10 for _ in range(3)]
            x_val = rng.randint(12, 28) * 10
            row_sum = sum(vals) + x_val
            question = f"Missing Data Table (Quarterly Units Produced):\nPlant A: Q1={vals[0]}, Q2=[X], Q3={vals[1]}, Q4={vals[2]}, Annual Total={row_sum}.\n\nFind the missing production figure [X] for Q2."
            expl = f"{vals[0]} + [X] + {vals[1]} + {vals[2]} = {row_sum} => [X] = {row_sum} - {sum(vals)} = {x_val}."
            return question, make_numeric_options(x_val, [10, -10, 20, -20, 30], rng), expl
        elif v == 2:
            # Ratio between two company totals
            rows = {c: [rng.randint(10, 25) * 10 for _ in range(3)] for c in comps}
            c1, c2 = rng.sample(comps, 2)
            s1, s2 = sum(rows[c1]), sum(rows[c2])
            while s1 == s2:
                rows[c1][0] += 20
                s1 = sum(rows[c1])
            g = math.gcd(s1, s2)
            ans_s = f"{s1//g}:{s2//g}"
            table = "\n".join(["Team | Jan | Feb | Mar"] + [f"{c:7s} | {vals[0]:3d} | {vals[1]:3d} | {vals[2]:3d}" for c, vals in rows.items()])
            question = f"Sales Data Table:\n{table}\n\nFind the ratio of total 3-month sales of {c1} to {c2}."
            expl = f"{c1} total = {s1}; {c2} total = {s2}. Ratio = {s1}:{s2} = {ans_s}."
            dists = [f"{s2//g}:{s1//g}", f"{s1//g+1}:{s2//g}", f"{s1//g}:{s2//g+1}", f"{s1//g+2}:{s2//g+1}"]
            return question, make_options(ans_s, dists, rng), expl
        else:
            # Central angle in Pie chart
            pcts = [15, 20, 25, 30, 10]
            rng.shuffle(pcts)
            cats = ["Hardware", "Cloud", "Security", "AI", "Support"]
            pick = rng.randint(0, 4)
            angle = Fraction(pcts[pick] * 360, 100)
            chart = ", ".join(f"{c}: {p}%" for c, p in zip(cats, pcts))
            question = f"Pie Chart (IT Sector Spend Share): {chart}.\n\nWhat is the central angle (in degrees) subtended by {cats[pick]}?"
            expl = f"Central angle = ({pcts[pick]}/100) × 360° = {fmt_num(angle)}°."
            return question, make_numeric_options(angle, [6, -6, 12, -12, 18], rng, suffix="°"), expl

    elif diff == "Hard":
        if v == 0:
            # Income vs Expenditure profit% = (Income - Exp)/Exp * 100
            yrs = ["2021", "2022", "2023", "2024"]
            incomes = [rng.choice([240, 300, 360, 420, 480]) for _ in range(4)]
            exps = [rng.choice([150, 200, 240, 300]) for _ in range(4)]
            for i in range(4):
                if exps[i] >= incomes[i]:
                    incomes[i] = exps[i] + rng.choice([60, 90, 120])
            pick = rng.randint(0, 3)
            prof_pct = Fraction((incomes[pick] - exps[pick]) * 100, exps[pick])
            lines = ["Year | Income (₹ Cr) | Expenditure (₹ Cr)"] + [f"{y} | {inc:13d} | {exp:18d}" for y, inc, exp in zip(yrs, incomes, exps)]
            question = "Financial Performance Table:\n" + "\n".join(lines) + f"\n\nProfit% = [(Income - Expenditure)/Expenditure] × 100. Find the profit percentage in {yrs[pick]}."
            expl = f"In {yrs[pick]}, Income = {incomes[pick]}, Expenditure = {exps[pick]}. Profit% = ({incomes[pick]-exps[pick]}/{exps[pick]}) × 100 = {fmt_num(prof_pct)}%."
            return question, make_numeric_options(prof_pct, [5, -5, 10, -10, 12], rng, suffix="%"), expl
        elif v == 1:
            # Average difference across two sets
            rows = {c: [rng.randint(15, 45) * 10 for _ in range(3)] for c in comps}
            c1, c2 = rng.sample(comps, 2)
            avg1 = Fraction(sum(rows[c1]), 3)
            avg2 = Fraction(sum(rows[c2]), 3)
            if avg1 == avg2:
                rows[c1][0] += 30
                avg1 = Fraction(sum(rows[c1]), 3)
            diff_avg = abs(avg1 - avg2)
            table = "\n".join(["City | Q1 | Q2 | Q3"] + [f"{c:7s} | {v[0]:2d} | {v[1]:2d} | {v[2]:2d}" for c, v in rows.items()])
            question = f"Shipment Volume (in Tons):\n{table}\n\nWhat is the difference between the average quarterly shipment of {c1} and {c2}?"
            expl = f"Avg({c1}) = {sum(rows[c1])}/3 = {fmt_num(avg1)}. Avg({c2}) = {sum(rows[c2])}/3 = {fmt_num(avg2)}. Difference = {fmt_num(diff_avg)} tons."
            return question, make_numeric_options(diff_avg, [5, -5, 10, -10, 15], rng, suffix=" tons"), expl
        elif v == 2:
            # Caselet paragraph
            tot = rng.choice([600, 800, 1000, 1200])
            pct_a = rng.choice([30, 35, 40])
            pct_b = rng.choice([25, 30, 35])
            pct_c = 100 - pct_a - pct_b
            a_cnt = tot * pct_a // 100
            b_cnt = tot * pct_b // 100
            c_cnt = tot - a_cnt - b_cnt
            m_a_pct = rng.choice([40, 50, 60])
            f_b_pct = rng.choice([40, 50, 60])
            m_a = a_cnt * m_a_pct // 100
            m_b = b_cnt * (100 - f_b_pct) // 100
            ans = m_a + m_b
            question = f"Caselet: An organization has {tot} employees across Tech ({pct_a}%), Sales ({pct_b}%), and Ops ({pct_c}%). In Tech, {m_a_pct}% are men. In Sales, {f_b_pct}% are women. How many men work in Tech and Sales combined?"
            expl = f"Tech employees = {a_cnt}, men = {m_a_pct}% of {a_cnt} = {m_a}. Sales employees = {b_cnt}, men = {100-f_b_pct}% of {b_cnt} = {m_b}. Combined men = {m_a} + {m_b} = {ans}."
            return question, make_numeric_options(ans, [20, -20, 40, -40, 50], rng), expl
        else:
            # Two missing entries X and Y
            r1 = [rng.randint(10, 20) * 10, 0, rng.randint(10, 20) * 10]
            x_val = rng.randint(12, 22) * 10
            t1 = r1[0] + x_val + r1[2]
            r2 = [rng.randint(10, 20) * 10, rng.randint(10, 20) * 10, 0]
            y_val = rng.randint(14, 24) * 10
            t2 = r2[0] + r2[1] + y_val
            pct = Fraction(x_val * 100, y_val)
            question = f"Missing Data Table (Units):\nModel P: Jan={r1[0]}, Feb=[X], Mar={r1[2]}, Total={t1}\nModel Q: Jan={r2[0]}, Feb={r2[1]}, Mar=[Y], Total={t2}\n\nWhat percentage is [X] of [Y]?"
            expl = f"[X] = {t1} - ({r1[0]}+{r1[2]}) = {x_val}. [Y] = {t2} - ({r2[0]}+{r2[1]}) = {y_val}. Percentage = ({x_val}/{y_val}) × 100 = {fmt_num(pct)}%."
            return question, make_numeric_options(pct, [5, -5, 10, -10, 15], rng, suffix="%"), expl

    else:  # Advanced
        if v == 0:
            # Double pie chart (Total students vs Passed students across branches)
            tot_enrolled = rng.choice([2000, 3000, 4000, 5000])
            tot_passed = tot_enrolled * rng.choice([60, 70, 75, 80]) // 100
            branches = ["CSE", "ECE", "ME", "CE"]
            enr_p = [30, 25, 25, 20]
            pas_p = [36, 24, 20, 20]
            rng.shuffle(enr_p)
            rng.shuffle(pas_p)
            idx = rng.randint(0, 3)
            enr_b = tot_enrolled * enr_p[idx] // 100
            pas_b = tot_passed * pas_p[idx] // 100
            while pas_b > enr_b:
                pas_p = [25, 25, 25, 25]
                pas_b = tot_passed * pas_p[idx] // 100
            pass_rate = Fraction(pas_b * 100, enr_b)
            e_str = ", ".join(f"{b}:{p}%" for b, p in zip(branches, enr_p))
            p_str = ", ".join(f"{b}:{p}%" for b, p in zip(branches, pas_p))
            question = f"Double Pie Chart: Enrolled ({tot_enrolled}): {e_str}. Passed ({tot_passed}): {p_str}.\n\nWhat is the pass percentage within the {branches[idx]} branch?"
            expl = f"Enrolled in {branches[idx]} = {enr_p[idx]}% of {tot_enrolled} = {enr_b}. Passed in {branches[idx]} = {pas_p[idx]}% of {tot_passed} = {pas_b}. Pass% = ({pas_b}/{enr_b})×100 = {fmt_num(pass_rate)}%."
            return question, make_numeric_options(pass_rate, [4, -4, 8, -8, 10], rng, suffix="%"), expl
        elif v == 1:
            # Overall percentage growth from Y1 to Y3 across all companies combined
            rows = {c: [rng.randint(10, 25) * 20, rng.randint(15, 35) * 20] for c in comps}
            s1 = sum(vals[0] for vals in rows.values())
            s2 = sum(vals[1] for vals in rows.values())
            if s2 == s1:
                rows[comps[0]][1] += 40
                s2 += 40
            pct = Fraction((s2 - s1) * 100, s1)
            word = "growth" if pct > 0 else "decline"
            table = "\n".join(["Firm | 2021 | 2024"] + [f"{c:7s} | {v[0]:4d} | {v[1]:4d}" for c, v in rows.items()])
            question = f"Industry Revenue Table (₹ Cr):\n{table}\n\nCalculate the aggregate percentage {word} across all four firms combined from 2021 to 2024."
            expl = f"Total 2021 = {s1}; Total 2024 = {s2}. Net change = {abs(s2-s1)}. Aggregate % {word} = ({abs(s2-s1)}/{s1})×100 = {fmt_num(abs(pct))}%."
            return question, make_numeric_options(abs(pct), [3, -3, 6, -6, 10], rng, suffix="%"), expl
        elif v == 2:
            # Cumulative percentage point difference between two shares
            t1, t2 = rng.choice([(4000, 5000), (5000, 6000), (8000, 10000)])
            p1 = rng.choice([18, 22, 24, 28])
            p2 = rng.choice([25, 30, 32, 35])
            v1 = t1 * p1 // 100
            v2 = t2 * p2 // 100
            pct_chg = Fraction((v2 - v1) * 100, v1)
            question = f"A company's IT budget rose from ₹{t1}k in 2023 to ₹{t2}k in 2024. Cloud infrastructure's share rose from {p1}% of the 2023 budget to {p2}% of the 2024 budget. By what percentage did actual Cloud spending increase?"
            expl = f"2023 Cloud spend = {p1}% of {t1}k = ₹{v1}k. 2024 Cloud spend = {p2}% of {t2}k = ₹{v2}k. % Increase = ({v2-v1}/{v1})×100 = {fmt_num(pct_chg)}%."
            return question, make_numeric_options(pct_chg, [5, -5, 10, -10, 15], rng, suffix="%"), expl
        else:
            # Find missing total given profit% and expenditure
            exp = rng.choice([250, 320, 400, 450, 500])
            prof_p = rng.choice([15, 20, 25, 30, 40])
            inc = exp * (100 + prof_p) // 100
            question = f"In a corporate financial chart, Firm Alpha recorded a {prof_p}% profit over expenditure in FY24. If its expenditure was ₹{exp} Crore, what was its gross income (in ₹ Crore)?"
            expl = f"Income = Expenditure × (1 + Profit%/100) = {exp} × (1 + {prof_p}/100) = ₹{inc} Crore."
            return question, make_numeric_options(inc, [25, -25, 50, -50, 75], rng, prefix="₹", suffix=" Cr"), expl


SUBTOPIC_GENERATORS = {
    "Number Systems": gen_number_systems,
    "Percentages": gen_percentages,
    "Profit and Loss": gen_profit_loss,
    "Simple and Compound Interest": gen_si_ci,
    "Time and Work": gen_time_work,
    "Time, Speed and Distance": gen_tsd,
    "Ratio and Proportion": gen_ratio,
    "Probability": gen_probability,
    "Permutations and Combinations": gen_pnc,
    "Algebra": gen_algebra,
    "Geometry and Mensuration": gen_geometry,
    "Averages": gen_averages,
    "Mixtures and Alligations": gen_mixtures,
    "Data Interpretation": gen_di,
}
