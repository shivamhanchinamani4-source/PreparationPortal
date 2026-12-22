# -*- coding: utf-8 -*-
"""
Aggregates all 7 Verbal Ability subtopic pools and serves verified unique questions.
"""
from common import make_options, normalize_text
import verbal_rc
import verbal_lang
import verbal_extra
import verbal_extra2
import verbal_extra3

SC_GENERIC_PROMPTS = {
    "Select the grammatically correct sentence:",
    "Choose the grammatically sound sentence:",
    "Identify the correct sentence:",
    "Select the grammatically correct option:",
    "Pick the sentence free from grammatical errors:",
    "Select the sentence demonstrating proper parallel structure:",
    "Choose the sentence without a dangling modifier:",
    "Identify the most concise and error-free sentence:",
    "Choose the sentence with accurate comparative usage:",
    "Select the sentence free from redundancy:",
    "Identify the grammatically impeccable sentence:",
    "Choose the sentence using the subjunctive mood correctly:",
    "Select the sentence with correct pronoun-antecedent agreement:",
    "Identify the sentence with accurate misplaced-modifier placement:",
    "Choose the sentence free from double negatives or redundancy:",
    "Select the sentence displaying flawless correlative parallelism:",
    "Choose the grammatically precise sentence:",
    "Identify the error-free conditional sentence:",
    "Select the sentence with correct tense sequence:",
    "Choose the sentence free from wordiness and redundancy:",
    "Pick the grammatically accurate sentence:",
    "Select the sentence using 'used to' correctly:",
    "Choose the correct comparison:",
    "Pick the error-free sentence:",
    "Select the grammatically sound sentence:",
    "Choose the proper sentence:",
    "Identify the sentence with accurate pronoun case:",
    "Select the sentence with clear modifier placement:",
    "Choose the sentence displaying proper parallelism:",
    "Identify the accurate formal sentence:",
    "Choose the sentence without comma splice:",
    "Select the correct subjunctive expression:",
    "Choose the properly punctuated and structured sentence:",
    "Select the sentence with faultless tense and conditional logic:",
    "Identify the most concise and idiomatic formal sentence:",
    "Choose the grammatically flawless sentence:",
    "Select the sentence avoiding faulty comparison:",
    "Identify the grammatically superior inversion sentence:",
    "Choose the correct sentence:",
    "Select the grammatically accurate sentence:",
    "Choose the accurate sentence:",
    "Select the right sentence:",
    "Pick the correct sentence:",
    "Select the sentence with correct verb agreement:",
    "Choose the properly parallel sentence:",
    "Select the accurate sentence:",
    "Choose the error-free sentence:",
    "Pick the concise, error-free sentence:",
    "Choose the sentence using the right relative pronoun:",
    "Pick the grammatically sound sentence:",
    "Select the error-free sentence:",
    "Choose the correct sentence using the subjunctive mood:",
    "Select the sentence with exact faulty-comparison correction:",
    "Choose the grammatically proper sentence:",
    "Select the properly punctuated sentence:",
    "Choose the correct sentence:",
    "Pick the right sentence:",
    "Choose the concise, idiomatic sentence:",
    "Select the sentence with faultless formal inversion:",
    "Identify the grammatically superior sentence:",
    "Choose the properly structured sentence:",
    "Pick the sentence avoiding double-subject or pronoun errors:",
    "Select the accurate conditional inversion:",
    "Choose the sentence demonstrating strict modifier and parallel precision:",
    "Identify the grammatically precise sentence:",
    "Select the sentence with faultless parallel correlatives:",
}


def _normalize_sc_entry(entry):
    if len(entry) == 4:
        diff, ans_str, dists, expl = entry
        q_text = f"Identify the grammatically correct revision of the following sentence:\n\"{dists[0]}\""
        return (diff, q_text, ans_str, dists, expl)
    diff, q_text, ans_str, dists, expl = entry
    if q_text.strip() in SC_GENERIC_PROMPTS or not any(ch in q_text for ch in ('"', "'")):
        q_text = f"{q_text.rstrip(':')} for:\n\"{dists[0]}\""
    return (diff, q_text, ans_str, dists, expl)


def _build_verbal_pools(rng):
    rc_raw = verbal_rc.get_rc_questions()
    pj_raw = verbal_rc.get_para_jumbles(rng)
    sa_raw = verbal_lang.get_syn_ant_questions()
    voc_raw = verbal_lang.ONE_WORD_SUBS + verbal_lang.IDIOMS_BANK + verbal_extra.EXTRA_VOCABULARY
    gram_raw = (
        verbal_lang.VOICE_SPEECH
        + verbal_lang.GRAMMAR_ITEMS
        + verbal_lang.ERROR_SPOTTING
        + verbal_extra.EXTRA_GRAMMAR
        + verbal_extra2.MORE_GRAMMAR
    )
    sc_all = (
        verbal_lang.SENTENCE_CORRECTIONS
        + verbal_extra.EXTRA_SC
        + verbal_extra2.SC_RULE_CASES
        + verbal_extra2.EXTRA_CONTEXT_SC
        + verbal_extra3.MORE_SC_3
    )
    sc_raw = [_normalize_sc_entry(e) for e in sc_all]
    fb_raw = (
        verbal_lang.FILL_BLANKS
        + verbal_extra.EXTRA_FB
        + verbal_extra2.MORE_FB
        + verbal_extra3.MORE_FB_3
    )

    return {
        "Reading Comprehension": rc_raw,
        "Para Jumbles": pj_raw,
        "Synonyms and Antonyms": sa_raw,
        "Vocabulary": voc_raw,
        "Grammar": gram_raw,
        "Sentence Correction": sc_raw,
        "Fill in the Blanks": fb_raw,
    }


def build_verbal_items_by_subtopic(rng):
    """
    Convert all curated verbal pools into structured verified question dicts grouped by subtopic.
    Deduplicates automatically by normalized question text.
    """
    pools = _build_verbal_pools(rng)
    result = {}
    seen_q = set()
    for subtopic, items in pools.items():
        list_q = []
        for entry in items:
            diff, q_text, ans_str, dists, expl = entry
            norm = normalize_text(q_text)
            if norm in seen_q:
                continue
            res = make_options(ans_str, dists, rng)
            if res is None:
                continue
            seen_q.add(norm)
            opts, ans_idx = res
            list_q.append({
                "difficulty": diff,
                "question": q_text,
                "options": opts,
                "answer": ans_idx,
                "explanation": expl,
            })
        result[subtopic] = list_q
    return result
