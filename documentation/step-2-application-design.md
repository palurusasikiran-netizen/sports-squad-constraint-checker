# Step 2 — Application Design

## 1. Purpose

This document records the AI-assisted application design phase
of the Sports Squad Constraint Checker project.

No application implementation was performed during this step.

---

## 2. Prompt Given to AI

## Step 2 — Design the Application

Now proceed to Step 2 — Design the Application.

Before writing any application code, design the simplest suitable solution based on the approved Step 1 requirements.

Read and use:
1. CLAUDE.md
2. HISTORY.md
3. documentation/step-1-requirements-analysis.md
4. requirements_spec.md
5. STUDENT_GUIDE.pdf
6. Student_SI26_P07-sports-squad-constraint-checker.pdf

Do NOT implement the application yet.

Design and document:
- Project/file structure
- Fixed roster data structure
- HTML/UI structure
- Player selection behavior
- Live count calculation
- Validation flow
- Independent evaluation of all 7 validation rules
- Required violation ordering
- VALID/INVALID result display
- Reset behavior
- Required sample/baseline behavior
- How the design will satisfy the acceptance tests
- Any important implementation decisions and edge cases

Keep the solution simple and use HTML, CSS, and vanilla JavaScript only.

Produce a clear Step 2 design specification for review.

Do not proceed to Step 3 or create application code until the Step 2 design has been reviewed and explicitly approved.

---

## 3. Step 2 Design Output

Step 2 — Design Complete
The design specification is ready for your review. Here are the key decisions made:

Architecture in one sentence
Three files (index.html, style.css, script.js). The ROSTER array in script.js is the single source of truth — the HTML is built from it at page load.

The five most important design points
#	Decision	Why it matters
1	Checkboxes render from JS, not hard-coded HTML	Roster data lives in exactly one place
2	Counts update on every change event; validation runs on button click	Resolves the ambiguity from Step 1 cleanly
3	collectViolations iterates ROSTER for Rule 5	Guarantees PLAYER_UNAVAILABLE messages appear in roster order regardless of click order
4	All 7 rules run with no return/break between them	The "no early exit" requirement is structurally enforced
5	Reset calls validateAndDisplay() internally	After reset, result is always VALID with no stale messages
Test 2 verified manually in the design
S01+S02+S03+S04+S05+S06+S08 → YEAR_2 = {S01,S02,S04,S06,S08} = 5 and S08 is UNAVAILABLE. Exactly two violations in the required order. ✓

Please review and approve, then say "proceed to Step 3" to begin implementation.

---

## 4. Step 2 Review Status

Status: COMPLETED — DESIGN READY FOR IMPLEMENTATION

The design was reviewed against the Step 1 requirements.
Implementation has not started.