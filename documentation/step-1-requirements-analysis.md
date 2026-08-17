# Step 1 — Requirements Analysis

## 1. Purpose

This document records the AI-assisted requirements-analysis phase of the
Sports Squad Constraint Checker project.

No application implementation was performed during this step.

---

## 2. Prompt Given to AI

# Step 1 — Analyze and Formalize Requirements

Before writing or modifying any application code, analyze the project
requirements.

First read these project files:

1. CLAUDE.md
2. HISTORY.md
3. STUDENT_GUIDE.pdf
4. Student_SI26_P07-sports-squad-constraint-checker.pdf

The official problem statement and student guide are the source of truth.

IMPORTANT:
Do NOT create, modify, or delete application code during this step.

We are currently performing Step 1 only.

Analyze and clearly document:

1. The fixed nine-player roster and each player's attributes.
2. All squad validation rules.
3. Selection-reference requirements.
4. Required validation messages.
5. Required violation ordering.
6. Required acceptance-test scenarios.
7. Expected result for each acceptance scenario.
8. Reset and built-in sample behavior.
9. Required UI elements.
10. What is in scope.
11. What is explicitly out of scope.
12. Important edge cases.
13. Evaluation requirements relevant to planning, AI prompting,
    design decisions, testing, and live modification.

Do not invent requirements that are not supported by the project documents.

Do not write application code.

Do not create HTML, CSS, JavaScript, React, backend, database,
or other implementation files.

At the end, provide:

A. A concise formal requirements specification.
B. A checklist of requirements that implementation must satisfy.
C. A list of important implementation pitfalls to avoid.
D. A summary of the acceptance tests.
E. A clear statement of what must be completed before moving to Step 2.

Also identify any ambiguity or conflict between the project documents,
if one exists, instead of making an unsupported assumption.

Do not start Step 2.
Do not implement anything yet.

After completing the analysis, wait for my review before proceeding

---

## 3. AI Output

Step 1 — Requirements Analysis Complete
I've read all four project files and produced the 
requirements_spec.md
. Here's a summary of what was found and documented:

What I verified
The browser subagent failed (Playwright 404 error), so I extracted the PDF content directly using .NET's DeflateStream decompression and CMap font decoding. The PDF title decoded to "SI26_P07: Sports Squad Constraint Checker" — confirming CLAUDE.md faithfully represents the official problem statement.

Key findings
The most critical implementation rules (easy to get wrong):

Trap	The Rule
UTILITY counting	UTILITY counts toward squad size + cohort totals, but NOT toward defender/forward minimums
Violation ordering	Exact order: size → goalkeeper → defenders → forwards → unavailable (roster order) → YEAR_2 cohort → YEAR_3 cohort
No early exit	All 7 rules must be evaluated independently — collect all violations, always
Test 2 proof	S01+S02+S03+S04+S05+S06+S08 must produce exactly two violations: PLAYER_UNAVAILABLE: S08 AND COHORT_LIMIT_EXCEEDED: YEAR_2 has 5, maximum 4
One ambiguity worth noting (F.3 → A3): The spec says counts must never be stale but also requires a "Validate Squad" button. My recommended resolution is: counts update live on checkbox change; validation result updates only on button click. Let me know if you want a different behavior.

Ready to review
Please review the specification. Once you're satisfied, give the go-ahead and we'll move to Step 2 — Design the Application.

---

## 4. Key Requirements Identified

- The application validates a manually selected seven-player squad.
- The squad is validated against the fixed local roster.
- All validation rules must be evaluated independently.
- Violations must be displayed in the required order.
- UTILITY players count toward squad size and cohort totals.
- UTILITY players do not count toward defender/forward minimums.
- The required S07 → S08 test must produce exactly two violations.
- Counts update when player selection changes.
- The validation result updates when the user clicks "Validate Squad".

---

## 5. Step 1 Status

**COMPLETED**

Requirements have been analyzed and formalized before application
implementation.

---

## 6. Output Produced

- `requirements_spec.md`

---

## 7. Next Step

**Step 2 — Design the Application**

The next step is to determine the UI structure, data representation,
validation architecture, and simplest suitable technology before implementation.