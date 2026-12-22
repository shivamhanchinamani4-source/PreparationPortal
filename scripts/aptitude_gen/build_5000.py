# -*- coding: utf-8 -*-
"""
Master builder & verifier for PrepLaunch 5,000 Unique Aptitude Question Bank.
- Preserves all 551 existing questions in data/aptitude/all_questions.json
- Generates & selects 4,449 verified unique questions across all 31 subtopics
- Balances difficulty across Easy (1250), Medium (1250), Hard (1250), Advanced (1250)
- Verifies uniqueness, 4 distinct options, answer bounds, and explanations
- Writes data/aptitude/*.json (backend seed sources only; touches zero frontend files)
"""
import json
import os
import random
from collections import Counter, defaultdict

import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from common import (
    MARKS_BY_DIFFICULTY,
    DIFFICULTIES,
    TOPIC_SUBTOPICS,
    LEGACY_MAPPING,
    category_for,
    normalize_text,
)
import quant
import logical
import verbal


ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
DATA_DIR = os.path.join(ROOT_DIR, "data", "aptitude")


def load_and_enrich_existing():
    all_path = os.path.join(DATA_DIR, "all_questions.json")
    with open(all_path, "r", encoding="utf-8") as f:
        existing = json.load(f)

    enriched = []
    seen_q = set()
    for idx, raw in enumerate(existing):
        cat = raw["category"].strip()
        leg_topic = raw.get("topic", "").strip()
        topic, subtopic = LEGACY_MAPPING.get((cat, leg_topic), (cat, leg_topic))
        diff = raw.get("difficulty", "Medium").strip()
        q_text = raw["question"].strip()
        norm = normalize_text(q_text)
        assert norm not in seen_q, f"Existing duplicate found at {raw.get('id')}: {q_text[:60]}"
        seen_q.add(norm)

        enriched.append({
            "questionId": f"APT-{idx + 1:04d}",
            "legacyId": raw.get("id"),
            "category": cat,
            "topic": topic,
            "subtopic": subtopic,
            "difficulty": diff,
            "marks": MARKS_BY_DIFFICULTY.get(diff, 1),
            "question": q_text,
            "options": [str(o).strip() for o in raw["options"]],
            "answer": int(raw["answer"]),
            "explanation": raw["explanation"].strip(),
        })
    return enriched, seen_q


def build_bank():
    rng = random.Random(20261216)
    bank, seen_q = load_and_enrich_existing()
    assert len(bank) == 551, f"Expected 551 existing questions, got {len(bank)}"

    next_num = len(bank) + 1

    def add_question(topic, subtopic, difficulty, q_text, opts, ans_idx, expl):
        nonlocal next_num
        q_clean = str(q_text).strip()
        norm = normalize_text(q_clean)
        if norm in seen_q:
            return False
        if not opts or len(opts) != 4:
            return False
        clean_opts = [str(o).strip() for o in opts]
        if len(set(o.lower() for o in clean_opts)) != 4 or any(not o for o in clean_opts):
            return False
        if not isinstance(ans_idx, int) or ans_idx < 0 or ans_idx > 3:
            return False
        expl_clean = str(expl).strip()
        if len(expl_clean) < 15:
            return False

        seen_q.add(norm)
        bank.append({
            "questionId": f"APT-{next_num:04d}",
            "category": category_for(topic, subtopic),
            "topic": topic,
            "subtopic": subtopic,
            "difficulty": difficulty,
            "marks": MARKS_BY_DIFFICULTY[difficulty],
            "question": q_clean,
            "options": clean_opts,
            "answer": ans_idx,
            "explanation": expl_clean,
        })
        next_num += 1
        return True

    # Count existing by subtopic and difficulty
    existing_sub_counts = Counter(q["subtopic"] for q in bank)
    existing_diff_counts = Counter(q["difficulty"] for q in bank)

    # 1. Verbal Ability (Target total: 1160 across 7 subtopics)
    # 5 subtopics @ 166 + 2 subtopics @ 165 = 1160
    verbal_targets = {
        "Reading Comprehension": 166,
        "Sentence Correction": 166,
        "Grammar": 166,
        "Vocabulary": 166,
        "Synonyms and Antonyms": 166,
        "Para Jumbles": 165,
        "Fill in the Blanks": 165,
    }
    verbal_pools = verbal.build_verbal_items_by_subtopic(rng)

    for sub, target_total in verbal_targets.items():
        need = target_total - existing_sub_counts[sub]
        pool = verbal_pools[sub]
        # Group by difficulty to select balanced across Easy/Medium/Hard/Advanced
        by_diff = defaultdict(list)
        for item in pool:
            by_diff[item["difficulty"]].append(item)
        for d in DIFFICULTIES:
            rng.shuffle(by_diff[d])

        added = 0
        # Round-robin prioritizing Advanced & Hard slightly so global 1250 balance stays smooth
        order = ["Advanced", "Hard", "Medium", "Easy"]
        while added < need:
            progressed = False
            for d in order:
                if added >= need:
                    break
                if by_diff[d]:
                    item = by_diff[d].pop()
                    if add_question("Verbal Ability", sub, item["difficulty"], item["question"], item["options"], item["answer"], item["explanation"]):
                        added += 1
                        progressed = True
            if not progressed:
                raise RuntimeError(f"Ran out of unique Verbal items for {sub} (added {added}/{need})")

    # 2. Compute exact remaining difficulty quotas for Quant (2240 total) + Logical (1600 total)
    # Quant: 14 subtopics * 160 = 2240
    # Logical: 10 subtopics * 160 = 1600
    ql_sub_targets = {}
    for sub in TOPIC_SUBTOPICS["Quantitative Aptitude"]:
        ql_sub_targets[("Quantitative Aptitude", sub)] = 160 - existing_sub_counts[sub]
    for sub in TOPIC_SUBTOPICS["Logical Reasoning"]:
        ql_sub_targets[("Logical Reasoning", sub)] = 160 - existing_sub_counts[sub]

    total_ql_needed = sum(ql_sub_targets.values())
    cur_diffs = Counter(q["difficulty"] for q in bank)
    global_diff_deficits = {d: 1250 - cur_diffs[d] for d in DIFFICULTIES}
    assert sum(global_diff_deficits.values()) == total_ql_needed, f"Mismatch {sum(global_diff_deficits.values())} vs {total_ql_needed}"

    # Assign exact (subtopic, difficulty) integer quotas matching both row sums (ql_sub_targets) and column sums (global_diff_deficits)
    cell_quotas = defaultdict(int)
    rem_row = dict(ql_sub_targets)
    rem_col = dict(global_diff_deficits)

    # First pass: proportional allocation matching global ratios across all 24 subtopics evenly
    keys = list(ql_sub_targets.keys())
    for k in keys:
        row_total = ql_sub_targets[k]
        for d in DIFFICULTIES:
            prop = (row_total * global_diff_deficits[d]) // total_ql_needed
            take = min(prop, rem_row[k], rem_col[d])
            cell_quotas[(k, d)] += take
            rem_row[k] -= take
            rem_col[d] -= take

    # Second pass: round-robin remaining single slots across keys & difficulties evenly
    while any(v > 0 for v in rem_row.values()):
        for k in keys:
            if rem_row[k] <= 0:
                continue
            best_d = max(DIFFICULTIES, key=lambda d: rem_col[d])
            assert rem_col[best_d] > 0
            cell_quotas[(k, best_d)] += 1
            rem_row[k] -= 1
            rem_col[best_d] -= 1

    assert all(v == 0 for v in rem_row.values())
    assert all(v == 0 for v in rem_col.values())

    # 3. Generate Quant and Logical questions matching cell_quotas
    all_gens = {**quant.SUBTOPIC_GENERATORS, **logical.SUBTOPIC_GENERATORS}

    for (topic, sub), need_total in ql_sub_targets.items():
        print(f"Generating {topic} -> {sub} (need {need_total})...", flush=True)
        gen_fn = all_gens[sub]
        for d in DIFFICULTIES:
            target_n = cell_quotas[((topic, sub), d)]
            created = 0
            attempts = 0
            max_attempts = target_n * 80 + 500
            while created < target_n and attempts < max_attempts:
                attempts += 1
                q_text, res, expl = gen_fn(d, rng)
                if res is None:
                    continue
                opts, ans_idx = res
                if add_question(topic, sub, d, q_text, opts, ans_idx, expl):
                    created += 1
            if created < target_n:
                raise RuntimeError(f"Could only generate {created}/{target_n} unique questions for {topic} -> {sub} ({d}) after {attempts} attempts")

    # 4. Strict Validation Audit
    assert len(bank) == 5000, f"Expected 5000 questions, got {len(bank)}"
    ids = [q["questionId"] for q in bank]
    assert len(set(ids)) == 5000, "Duplicate questionId detected!"
    q_norms = [normalize_text(q["question"]) for q in bank]
    assert len(set(q_norms)) == 5000, "Duplicate normalized question text detected!"
    cat_q_keys = [(q["category"], q["question"]) for q in bank]
    assert len(set(cat_q_keys)) == 5000, "Duplicate (category, question) detected!"

    for q in bank:
        assert len(q["options"]) == 4
        assert len(set(o.lower() for o in q["options"])) == 4
        assert 0 <= q["answer"] <= 3
        assert len(q["explanation"]) >= 10
        assert q["difficulty"] in DIFFICULTIES

    # 5. Export JSON datasets
    with open(os.path.join(DATA_DIR, "all_questions.json"), "w", encoding="utf-8") as f:
        json.dump(bank, f, indent=2, ensure_ascii=False)

    cat_files = [
        ("quantitative.json", "Quantitative Aptitude"),
        ("logical.json", "Logical Reasoning"),
        ("verbal.json", "Verbal Ability"),
        ("di.json", "Data Interpretation"),
        ("analytical.json", "Analytical Ability"),
    ]
    for fname, cname in cat_files:
        subset = [q for q in bank if q["category"] == cname]
        with open(os.path.join(DATA_DIR, fname), "w", encoding="utf-8") as f:
            json.dump(subset, f, indent=2, ensure_ascii=False)

    # Print summary report
    print(f"SUCCESS: Generated and verified {len(bank)} unique aptitude questions.")
    print("Topic counts:", dict(Counter(q["topic"] for q in bank)))
    print("Category counts:", dict(Counter(q["category"] for q in bank)))
    print("Difficulty counts:", dict(Counter(q["difficulty"] for q in bank)))
    sub_counts = Counter((q["topic"], q["subtopic"]) for q in bank)
    print(f"Unique subtopics covered: {len(sub_counts)}")
    for (t, s) in sorted(sub_counts.keys()):
        print(f"  {t} | {s:32s} : {sub_counts[(t, s)]}")


if __name__ == "__main__":
    build_bank()
