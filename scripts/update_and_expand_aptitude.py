# -*- coding: utf-8 -*-
"""
Script to expand Aptitude Question Bank to 550+ questions,
fix duplicate prompts, and regenerate all data/aptitude/*.js and *.json files.
"""
import json
import os

with open("data/aptitude/all_questions.json", "r", encoding="utf-8") as f:
    questions = json.load(f)

print(f"Loaded existing questions: {len(questions)}")

# Fix apt_0309 prompt to be distinct
for q in questions:
    if q["id"] == "apt_0309":
        q["question"] = "Select the sentence with correct subject-verb agreement using correlative conjunctions ('neither...nor'):"
        break

qid = len(questions) + 1

def add_new_q(cat, topic, diff, q_text, opts, ans_idx, expl):
    global qid
    questions.append({
        "id": f"apt_{qid:04d}",
        "category": cat,
        "topic": topic,
        "difficulty": diff,
        "question": q_text,
        "options": opts,
        "answer": ans_idx,
        "explanation": expl
    })
    qid += 1

# 1. QUANTITATIVE APTITUDE: Clocks and Calendar (6) + Mensuration and Geometry (6) = 12
c_q = "Quantitative Aptitude"

# Clocks and Calendar
t_cc = "Clocks and Calendar"
add_new_q(c_q, t_cc, "Easy", "What was the day of the week on 15th August 1947?", ["Thursday", "Friday", "Saturday", "Sunday"], 1, "1600 yrs = 0 odd days, 300 yrs = 1 odd day. 46 yrs (11 leap, 35 ordinary) = 22 + 35 = 57 odd days = 1 odd day. Days in 1947 up to Aug 15 = 31+28+31+30+31+30+31+15 = 227 days = 3 odd days. Total odd days = 1 + 1 + 3 = 5 odd days -> Friday.")
add_new_q(c_q, t_cc, "Easy", "An accurate clock shows 8 o'clock in the morning. Through how many degrees will the hour hand rotate when the clock shows 2 o'clock in the afternoon?", ["144°", "150°", "168°", "180°"], 3, "Time span = 6 hours. Rate of hour hand = 360° / 12 = 30° per hour. Total rotation = 6 * 30° = 180°.")
add_new_q(c_q, t_cc, "Easy", "How many times do the hands of an analog clock coincide (overlap) in 24 hours?", ["20 times", "22 times", "24 times", "44 times"], 1, "In every 12 hours, hands coincide 11 times (between 11 and 1 they coincide once at 12:00). In 24 hours = 11 * 2 = 22 times.")
add_new_q(c_q, t_cc, "Medium", "Find the angle between the hour hand and the minute hand of a clock at 3:40.", ["120°", "125°", "130°", "135°"], 2, "Formula: Angle = |30H - (11/2)M| = |30(3) - (11/2)(40)| = |90 - 220| = 130°.")
add_new_q(c_q, t_cc, "Medium", "The calendar for the year 2020 will be identical to which future year?", ["2040", "2044", "2048", "2052"], 2, "A leap year repeats its calendar every 28 years (unless crossing a non-leap century). 2020 + 28 = 2048.")
add_new_q(c_q, t_cc, "Hard", "At what time between 4 and 5 o'clock will the hands of a clock be at right angles (90°) for the first time?", ["4 hr 5 5/11 min", "4 hr 38 2/11 min", "4 hr 10 min", "4 hr 15 min"], 0, "Angle = |30(4) - (11/2)M| = 90. 120 - 5.5M = 90 => 5.5M = 30 => M = 60/11 = 5 5/11 minutes.")

# Mensuration and Geometry
t_mg = "Mensuration and Geometry"
add_new_q(c_q, t_mg, "Easy", "The radius of a circle is increased by 20%. By what percentage does its area increase?", ["20%", "40%", "44%", "48%"], 2, "Area is proportional to r^2. New area = (1.2)^2 = 1.44 = 44% increase.")
add_new_q(c_q, t_mg, "Easy", "If the perimeter of a semi-circle is 36 cm, what is its diameter (taking π = 22/7)?", ["7 cm", "14 cm", "21 cm", "28 cm"], 1, "Perimeter = πr + 2r = r(22/7 + 2) = r(36/7) = 36 => r = 7 cm. Diameter = 2r = 14 cm.")
add_new_q(c_q, t_mg, "Medium", "A solid metallic sphere of radius 6 cm is melted and recast into small solid spheres of radius 2 cm each. How many small spheres can be made?", ["9", "18", "27", "36"], 2, "Number of spheres = (R / r)^3 = (6 / 2)^3 = 3^3 = 27.")
add_new_q(c_q, t_mg, "Medium", "The length, breadth, and height of a room are 12 m, 9 m, and 8 m. Find the length of the longest pole that can be placed in the room.", ["15 m", "17 m", "19 m", "21 m"], 1, "Longest diagonal = sqrt(L^2 + B^2 + H^2) = sqrt(144 + 81 + 64) = sqrt(289) = 17 m.")
add_new_q(c_q, t_mg, "Hard", "If the total surface area of a cube is 294 cm², what is its volume?", ["216 cm³", "343 cm³", "512 cm³", "729 cm³"], 1, "Surface area = 6a² = 294 => a² = 49 => a = 7 cm. Volume = a³ = 7³ = 343 cm³.")
add_new_q(c_q, t_mg, "Hard", "The ratio between the length and breadth of a rectangular field is 3:2. If the perimeter is 80 m, find its area.", ["320 m²", "360 m²", "384 m²", "400 m²"], 2, "Perimeter = 2(3x + 2x) = 10x = 80 => x = 8. Length = 24 m, Breadth = 16 m. Area = 24 * 16 = 384 m².")

# 2. LOGICAL REASONING: Cubes and Dices (6)
c_l = "Logical Reasoning"
t_cdice = "Cubes and Dices"
add_new_q(c_l, t_cdice, "Easy", "In a standard 6-sided dice, the sum of opposite faces is always equal to:", ["5", "6", "7", "8"], 2, "On any standard die, opposite faces always sum to 7 (1 opposite 6, 2 opposite 5, 3 opposite 4).")
add_new_q(c_l, t_cdice, "Easy", "A cube cut into 27 equal smaller cubes will have how many small cubes with exactly 3 faces painted?", ["4", "6", "8", "12"], 2, "Only corner cubes have 3 painted faces. A cube has exactly 8 corners regardless of size.")
add_new_q(c_l, t_cdice, "Medium", "A large wooden cube painted red on all sides is cut into 64 small identical cubes. How many small cubes have exactly two painted faces?", ["16", "24", "32", "36"], 1, "n = (64)^(1/3) = 4. Cubes with 2 painted faces lie on edges: 12 * (n - 2) = 12 * (4 - 2) = 24.")
add_new_q(c_l, t_cdice, "Medium", "A cube painted blue on all sides is cut into 125 smaller identical cubes. How many small cubes have NO face painted?", ["8", "16", "27", "36"], 2, "n = (125)^(1/3) = 5. Inner unpainted cubes = (n - 2)³ = (5 - 2)³ = 3³ = 27.")
add_new_q(c_l, t_cdice, "Hard", "A cube is painted green on all faces and cut into 64 smaller cubes. How many cubes have exactly one face painted?", ["16", "20", "24", "32"], 2, "n = 4. Cubes with 1 face painted lie in the center of faces: 6 * (n - 2)² = 6 * (4 - 2)² = 6 * 4 = 24.")
add_new_q(c_l, t_cdice, "Hard", "Two positions of a dice are shown. In position 1: top is 3, front is 1, right is 2. In position 2: top is 3, front is 4, right is 5. What number is opposite 1?", ["2", "4", "5", "6"], 1, "Since face 3 is common and in the same top orientation, the adjacent faces correspond directly: front 1 in position 1 is opposite front 4 in position 2.")

# 3. VERBAL ABILITY: Para Jumbles (6)
c_v = "Verbal Ability"
t_pj = "Para Jumbles"
add_new_q(c_v, t_pj, "Easy", "Rearrange the sentences into a coherent paragraph:\nP: Artificial intelligence is advancing rapidly across global industries.\nQ: Many software firms are integrating neural models into workflows.\nR: However, ethical governance remains a vital challenge.\nS: Consequently, international regulators are establishing guidelines.", ["P - Q - R - S", "Q - P - S - R", "R - S - P - Q", "S - R - Q - P"], 0, "Logical order: General assertion (P) -> Corporate adoption (Q) -> Complication/Challenge (R) -> Consequence/Policy (S). Order is P-Q-R-S.")
add_new_q(c_v, t_pj, "Easy", "Rearrange into logical sequence:\nP: He decided to pursue a master's degree abroad.\nQ: After graduating with distinction in engineering.\nR: He prepared systematically for the GRE and TOEFL.\nS: Eventually, he secured full scholarship admission.", ["Q - P - R - S", "P - Q - S - R", "Q - R - P - S", "R - S - Q - P"], 0, "Chronological order: Completion of undergrad (Q) -> Career decision (P) -> Exam preparation (R) -> Final admission outcome (S). Order is Q-P-R-S.")
add_new_q(c_v, t_pj, "Medium", "Rearrange into a meaningful paragraph:\nP: Clean renewable energy is imperative to avert climate catastrophes.\nQ: Investment in solar photovoltaics and wind reached record highs.\nR: Yet, robust battery storage systems are critical for grid stability.\nS: Global energy transitions have gained unprecedented momentum.", ["P - S - Q - R", "Q - R - P - S", "S - P - R - Q", "P - Q - R - S"], 0, "Narrative flow: Imperative need (P) -> Momentum (S) -> Specific investment evidence (Q) -> Storage caveat (R). Order is P-S-Q-R.")
add_new_q(c_v, t_pj, "Medium", "Rearrange into logical sequence:\nP: Software quality assurance ensures reliable user experiences.\nQ: Automated test suites catch regression defects before deployment.\nR: Continuous integration pipelines trigger these tests on every commit.\nS: As a result, software release velocity accelerates safely.", ["P - Q - R - S", "Q - P - S - R", "P - R - Q - S", "R - S - P - Q"], 0, "Concept (P) -> Tool capability (Q) -> CI execution trigger (R) -> Velocity result (S). Order is P-Q-R-S.")
add_new_q(c_v, t_pj, "Hard", "Rearrange into a coherent paragraph:\nP: Active listening is the foundational cornerstone of modern engineering leadership.\nQ: By attentively hearing diverse perspectives, managers uncover latent bottlenecks.\nR: This open dialogue fosters psychological safety across sprint teams.\nS: Ultimately, collaborative problem-solving flourishes and project velocity rises.", ["P - Q - R - S", "Q - P - R - S", "P - R - Q - S", "S - R - Q - P"], 0, "Thesis (P) -> Method (Q) -> Intermediary cultural outcome (R) -> Ultimate velocity achievement (S). Order is P-Q-R-S.")
add_new_q(c_v, t_pj, "Hard", "Rearrange into a meaningful sequence:\nP: The sudden surge in cloud adoption reshaped enterprise infrastructure.\nQ: Legacy monolithic codebases struggled to scale with elastic demand.\nR: Organizations consequently adopted microservices and containerization.\nS: Cloud management costs stabilized while deployment agility quadrupled.", ["P - Q - R - S", "Q - P - S - R", "P - R - Q - S", "S - R - Q - P"], 0, "Market shift (P) -> Legacy limitation (Q) -> Architectural remedy (R) -> Measurable business outcome (S). Order is P-Q-R-S.")

# 4. DATA INTERPRETATION: Radar Charts & Missing Data (4)
c_di = "Data Interpretation"
t_rc_di = "Radar and Web Charts"
radar_info = "Data Table: Employee Skill Ratings (out of 10) in 4 technical competencies:\nCandidate | Coding | System Design | Problem Solving | Communication\nAman      |    9   |       7       |        8        |       6\nBhavna    |    7   |       9       |        8        |       8\nChetan    |    8   |       6       |        9        |       7\n"

add_new_q(c_di, t_rc_di, "Easy", f"{radar_info}\nWhich candidate achieved the highest aggregate score across all four competencies?", ["Aman", "Bhavna", "Chetan", "Aman and Bhavna tied"], 1, "Aman = 9+7+8+6 = 30. Bhavna = 7+9+8+8 = 32. Chetan = 8+6+9+7 = 30. Bhavna is highest with 32.")
add_new_q(c_di, t_rc_di, "Medium", f"{radar_info}\nWhat is Bhavna's average rating percentage across all four competencies (out of 10)?", ["75%", "80%", "82.5%", "85%"], 1, "Bhavna's total = 32 out of 40. Average % = (32 / 40) * 100 = 80%.")

t_md_di = "Missing Data Tables"
missing_info = "Missing Data Context: Sales of laptops (in units) across 3 quarters:\nBrand | Q1  | Q2  | Q3  | Total\nDell  | 120 | [X] | 150 | 410\nHP    | 140 | 160 | [Y] | 480\n"

add_new_q(c_di, t_md_di, "Medium", f"{missing_info}\nFind the missing value [X] for Dell's Q2 sales.", ["130", "140", "150", "160"], 1, "120 + X + 150 = 410 => X = 410 - 270 = 140 units.")
add_new_q(c_di, t_md_di, "Hard", f"{missing_info}\nWhat is the ratio of Dell's Q2 sales [X] to HP's Q3 sales [Y]?", ["7:9", "1:1", "9:7", "4:5"], 0, "X = 140. For HP: 140 + 160 + Y = 480 => Y = 480 - 300 = 180. Ratio X:Y = 140:180 = 7:9.")

# 5. ANALYTICAL ABILITY: Course of Action & Cause and Effect (4)
c_a = "Analytical Ability"
t_coa = "Course of Action"
add_new_q(c_a, t_coa, "Easy", "Statement: Major traffic congestion occurs daily outside the college campus during peak morning hours.\nCourses of Action:\nI. Stagger arrival timings and deploy traffic wardens.\nII. Ban all students from attending college.", ["Only I is a feasible course of action", "Only II is a feasible course of action", "Both I and II are feasible", "Neither I nor II is feasible"], 0, "Course I directly addresses traffic congestion through constructive traffic management. Course II is disproportionately punitive and absurd.")
add_new_q(c_a, t_coa, "Medium", "Statement: Several software modules suffered memory leaks during stress testing prior to production deployment.\nCourses of Action:\nI. Conduct memory profiling and refactor unclosed resource allocations.\nII. Deploy the software to production immediately without modifications.", ["Only I is a correct course of action", "Only II is a correct course of action", "Both I and II are correct", "Neither I nor II is correct"], 0, "Action I systematically identifies and fixes leaks using profilers. Action II risks catastrophic production crashes.")

t_cae = "Cause and Effect"
add_new_q(c_a, t_cae, "Easy", "Statements:\nI. The municipality conducted intensive fogging and removed stagnant water pools.\nII. The incidence of dengue fever in the locality decreased by 85% this monsoon.", ["Statement I is the cause and statement II is its effect", "Statement II is the cause and statement I is its effect", "Both statements are independent causes", "Both statements are effects of independent causes"], 0, "Fogging and eradicating mosquito larvae (Cause) directly led to the sharp decrease in dengue incidences (Effect).")
add_new_q(c_a, t_cae, "Hard", "Statements:\nI. The central bank raised benchmark interest rates by 50 basis points.\nII. Commercial banks increased home loan and personal loan interest rates.", ["Statement I is the cause and statement II is its effect", "Statement II is the cause and statement I is its effect", "Both are independent causes", "Both are unrelated effects"], 0, "The central bank's rate hike (monetary policy cause) forces retail banks to elevate borrowing costs for consumers (effect).")

print(f"Total Aptitude questions after expansion: {len(questions)}")

# Verify all questions
for idx, q in enumerate(questions):
    assert len(q["options"]) == 4, f"Options != 4 at {q['id']}"
    assert 0 <= q["answer"] <= 3, f"Answer out of bounds at {q['id']}"
    assert len(q["explanation"]) > 10, f"Short explanation at {q['id']}"

# Export categorized files
cats = [
    ("quantitative", "Quantitative Aptitude", "window.AptitudeQuantitative"),
    ("logical", "Logical Reasoning", "window.AptitudeLogical"),
    ("verbal", "Verbal Ability", "window.AptitudeVerbal"),
    ("di", "Data Interpretation", "window.AptitudeDI"),
    ("analytical", "Analytical Ability", "window.AptitudeAnalytical")
]

for file_prefix, cat_name, window_var in cats:
    cat_qs = [q for q in questions if q['category'] == cat_name]
    js_content = f"// Auto-generated Aptitude Question Bank: {cat_name}\n"
    js_content += f"{window_var} = {json.dumps(cat_qs, indent=2)};\n"
    with open(f"data/aptitude/{file_prefix}.js", "w", encoding="utf-8") as f:
        f.write(js_content)
    with open(f"data/aptitude/{file_prefix}.json", "w", encoding="utf-8") as f:
        json.dump(cat_qs, f, indent=2)
    print(f"Wrote data/aptitude/{file_prefix}.js and .json ({len(cat_qs)} questions)")

# Master JSON
with open("data/aptitude/all_questions.json", "w", encoding="utf-8") as f:
    json.dump(questions, f, indent=2)

print("Export completed successfully!")
