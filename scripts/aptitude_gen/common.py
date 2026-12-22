# -*- coding: utf-8 -*-
"""
Common utilities, uniqueness registry, distractor validation,
and canonical topic/subtopic mapping for PrepLaunch 5,000-question bank.
"""
import re
import random
from fractions import Fraction

MARKS_BY_DIFFICULTY = {
    "Easy": 1,
    "Medium": 1,
    "Hard": 2,
    "Advanced": 3,
}

DIFFICULTIES = ["Easy", "Medium", "Hard", "Advanced"]

TOPIC_SUBTOPICS = {
    "Quantitative Aptitude": [
        "Number Systems",
        "Percentages",
        "Profit and Loss",
        "Simple and Compound Interest",
        "Time and Work",
        "Time, Speed and Distance",
        "Ratio and Proportion",
        "Probability",
        "Permutations and Combinations",
        "Algebra",
        "Geometry and Mensuration",
        "Averages",
        "Mixtures and Alligations",
        "Data Interpretation",
    ],
    "Logical Reasoning": [
        "Number and Letter Series",
        "Coding and Decoding",
        "Blood Relations",
        "Directions",
        "Seating Arrangements",
        "Puzzles",
        "Syllogisms",
        "Statement and Conclusions",
        "Analogies",
        "Clocks and Calendars",
    ],
    "Verbal Ability": [
        "Reading Comprehension",
        "Sentence Correction",
        "Grammar",
        "Vocabulary",
        "Synonyms and Antonyms",
        "Para Jumbles",
        "Fill in the Blanks",
    ],
}

# Mapping legacy (category, topic) pairs in existing 551 questions to canonical (topic, subtopic)
LEGACY_MAPPING = {
    ("Quantitative Aptitude", "Number System"): ("Quantitative Aptitude", "Number Systems"),
    ("Quantitative Aptitude", "Percentage"): ("Quantitative Aptitude", "Percentages"),
    ("Quantitative Aptitude", "Profit and Loss"): ("Quantitative Aptitude", "Profit and Loss"),
    ("Quantitative Aptitude", "Simple and Compound Interest"): ("Quantitative Aptitude", "Simple and Compound Interest"),
    ("Quantitative Aptitude", "Time and Work"): ("Quantitative Aptitude", "Time and Work"),
    ("Quantitative Aptitude", "Time, Speed and Distance"): ("Quantitative Aptitude", "Time, Speed and Distance"),
    ("Quantitative Aptitude", "Ratio and Proportion"): ("Quantitative Aptitude", "Ratio and Proportion"),
    ("Quantitative Aptitude", "Problems on Ages"): ("Quantitative Aptitude", "Algebra"),
    ("Quantitative Aptitude", "Probability"): ("Quantitative Aptitude", "Probability"),
    ("Quantitative Aptitude", "Permutation and Combination"): ("Quantitative Aptitude", "Permutations and Combinations"),
    ("Quantitative Aptitude", "Mensuration and Geometry"): ("Quantitative Aptitude", "Geometry and Mensuration"),
    ("Quantitative Aptitude", "Average"): ("Quantitative Aptitude", "Averages"),
    ("Quantitative Aptitude", "Mixtures and Allegations"): ("Quantitative Aptitude", "Mixtures and Alligations"),
    ("Quantitative Aptitude", "Clocks and Calendar"): ("Logical Reasoning", "Clocks and Calendars"),
    ("Data Interpretation", "Tables"): ("Quantitative Aptitude", "Data Interpretation"),
    ("Data Interpretation", "Bar Graphs"): ("Quantitative Aptitude", "Data Interpretation"),
    ("Data Interpretation", "Pie Charts"): ("Quantitative Aptitude", "Data Interpretation"),
    ("Data Interpretation", "Line Graphs"): ("Quantitative Aptitude", "Data Interpretation"),
    ("Data Interpretation", "Caselets"): ("Quantitative Aptitude", "Data Interpretation"),
    ("Data Interpretation", "Radar and Web Charts"): ("Quantitative Aptitude", "Data Interpretation"),
    ("Data Interpretation", "Missing Data Tables"): ("Quantitative Aptitude", "Data Interpretation"),
    ("Logical Reasoning", "Number Series"): ("Logical Reasoning", "Number and Letter Series"),
    ("Logical Reasoning", "Alphabet Series"): ("Logical Reasoning", "Number and Letter Series"),
    ("Logical Reasoning", "Coding and Decoding"): ("Logical Reasoning", "Coding and Decoding"),
    ("Logical Reasoning", "Blood Relations"): ("Logical Reasoning", "Blood Relations"),
    ("Logical Reasoning", "Direction Sense"): ("Logical Reasoning", "Directions"),
    ("Logical Reasoning", "Seating Arrangements"): ("Logical Reasoning", "Seating Arrangements"),
    ("Logical Reasoning", "Puzzles"): ("Logical Reasoning", "Puzzles"),
    ("Logical Reasoning", "Cubes and Dices"): ("Logical Reasoning", "Puzzles"),
    ("Logical Reasoning", "Syllogisms"): ("Logical Reasoning", "Syllogisms"),
    ("Logical Reasoning", "Analogy"): ("Logical Reasoning", "Analogies"),
    ("Logical Reasoning", "Classification"): ("Logical Reasoning", "Analogies"),
    ("Analytical Ability", "Statement and Conclusion"): ("Logical Reasoning", "Statement and Conclusions"),
    ("Analytical Ability", "Statement and Assumption"): ("Logical Reasoning", "Statement and Conclusions"),
    ("Analytical Ability", "Course of Action"): ("Logical Reasoning", "Statement and Conclusions"),
    ("Analytical Ability", "Cause and Effect"): ("Logical Reasoning", "Statement and Conclusions"),
    ("Analytical Ability", "Logical Sequences"): ("Logical Reasoning", "Puzzles"),
    ("Analytical Ability", "Data Sufficiency"): ("Logical Reasoning", "Puzzles"),
    ("Verbal Ability", "Reading Comprehension"): ("Verbal Ability", "Reading Comprehension"),
    ("Verbal Ability", "Sentence Correction"): ("Verbal Ability", "Sentence Correction"),
    ("Verbal Ability", "Grammar"): ("Verbal Ability", "Grammar"),
    ("Verbal Ability", "Error Detection"): ("Verbal Ability", "Grammar"),
    ("Verbal Ability", "Vocabulary"): ("Verbal Ability", "Vocabulary"),
    ("Verbal Ability", "Synonyms and Antonyms"): ("Verbal Ability", "Synonyms and Antonyms"),
    ("Verbal Ability", "Para Jumbles"): ("Verbal Ability", "Para Jumbles"),
    ("Verbal Ability", "Fill in the Blanks"): ("Verbal Ability", "Fill in the Blanks"),
}


def category_for(topic, subtopic):
    """Map canonical (topic, subtopic) to one of the 5 portal categories."""
    if subtopic == "Data Interpretation":
        return "Data Interpretation"
    if subtopic == "Statement and Conclusions":
        return "Analytical Ability"
    return topic


def normalize_text(text):
    """Normalize whitespace and casing for duplicate detection."""
    return re.sub(r"\s+", " ", str(text).strip().lower())


def fmt_num(val):
    """Format int/float/Fraction cleanly."""
    if isinstance(val, Fraction):
        if val.denominator == 1:
            return str(val.numerator)
        fval = float(val)
        if abs(fval * 100 - round(fval * 100)) < 1e-9:
            s = f"{fval:.2f}".rstrip("0").rstrip(".")
            return s
        return f"{val.numerator}/{val.denominator}"
    if isinstance(val, float):
        if abs(val - round(val)) < 1e-9:
            return str(int(round(val)))
        return f"{val:.2f}".rstrip("0").rstrip(".")
    return str(val)


def make_options(correct_str, distractors, rng):
    """
    Build 4 unique, shuffled options containing correct_str and 3 distinct distractors.
    Returns (options_list, answer_index) or None if fewer than 3 distinct distractors exist.
    """
    correct_s = str(correct_str).strip()
    seen = {correct_s.lower()}
    clean_dist = []
    for d in distractors:
        ds = str(d).strip()
        if ds and ds.lower() not in seen:
            seen.add(ds.lower())
            clean_dist.append(ds)
        if len(clean_dist) == 3:
            break
    if len(clean_dist) < 3:
        return None
    opts = [correct_s] + clean_dist
    rng.shuffle(opts)
    ans_idx = opts.index(correct_s)
    return opts, ans_idx


def make_numeric_options(correct_val, candidate_offsets, rng, suffix="", prefix=""):
    """Generate 4 unique numeric options cleanly formatted with optional prefix/suffix."""
    def fmt(v):
        return f"{prefix}{fmt_num(v)}{suffix}"

    correct_s = fmt(correct_val)
    dists = []
    for off in candidate_offsets:
        cand = correct_val + off if not isinstance(off, tuple) else off[0]
        if isinstance(cand, (int, float, Fraction)) and cand >= 0:
            s = fmt(cand)
            if s != correct_s:
                dists.append(s)
    # Fallback positive offsets if needed
    step = 1 if isinstance(correct_val, int) and abs(correct_val) < 20 else max(1, int(abs(float(correct_val)) * 0.1) or 2)
    for k in range(1, 15):
        for sign in (1, -1):
            cand = correct_val + sign * k * step
            if cand > 0:
                s = fmt(cand)
                if s != correct_s:
                    dists.append(s)
    return make_options(correct_s, dists, rng)


NAMES_M = ["Aarav", "Rohan", "Vikram", "Karthik", "Siddharth", "Arjun", "Manish", "Nikhil", "Pranav", "Deepak", "Suresh", "Rahul", "Aditya", "Varun", "Kunal"]
NAMES_F = ["Ananya", "Priya", "Sneha", "Kavya", "Divya", "Meera", "Neha", "Riya", "Pooja", "Shruti", "Nandini", "Tanvi", "Aishwarya", "Kritika", "Swati"]
NAMES_ALL = NAMES_M + NAMES_F
CITIES = ["Bengaluru", "Pune", "Hyderabad", "Chennai", "Mumbai", "Delhi", "Kolkata", "Jaipur", "Kochi", "Ahmedabad"]
COMPANIES = ["Infosys", "TCS", "Wipro", "Accenture", "Cognizant", "Capgemini", "Zoho", "Oracle", "SAP", "Flipkart"]
PRODUCTS = ["laptop", "smartphone", "printer", "monitor", "tablet", "headphones", "camera", "projector", "router", "smartwatch"]
