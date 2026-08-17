# Sports Squad Constraint Checker — Project Instructions

## 1. Project Overview

Build a compact browser-based Sports Squad Constraint Checker for students organizing an inter-hostel futsal match.

The application must validate a manually selected seven-player squad against a fixed local roster.

The application is a rule-based validation tool.

The user selects the players.
The application checks the selection.
The application reports whether the selection is VALID or INVALID.

The application must NOT:
- Optimize a squad
- Automatically select players
- Recommend players
- Rank players
- Generate a replacement squad
- Manage matches
- Manage tournaments
- Manage accounts
- Manage bookings

The application should only validate the user's selection.

---

## 2. Source of Truth

The official problem statement PDF and Student Guide PDF in the project are the primary sources of truth.

Use the exact roster, rules, contracts, acceptance criteria, and evaluation requirements from the problem statement.

Do not invent or change requirements.

If a requirement is unclear, inspect the problem statement before making assumptions.

---

## 3. Technology Stack

Use:

- HTML
- CSS
- Vanilla JavaScript

Prefer the simplest implementation that fully satisfies the requirements.

Do not introduce React, Vue, Angular, Node.js, Express, databases, APIs, authentication, or other unnecessary layers unless a requirement genuinely requires them.

The roster is fixed and local, and the validation is deterministic, so the core application should run entirely in the browser.

Avoid over-engineering.

---

## 4. Fixed Roster

Use the exact nine-player roster from the problem statement:

- S01 — Aditi Rao — GOALKEEPER — YEAR_2 — AVAILABLE
- S02 — Bilal Khan — DEFENDER — YEAR_2 — AVAILABLE
- S03 — Chitra Nair — DEFENDER — YEAR_3 — AVAILABLE
- S04 — Deepak Shah — FORWARD — YEAR_2 — AVAILABLE
- S05 — Esha Roy — FORWARD — YEAR_3 — AVAILABLE
- S06 — Farhan Das — UTILITY — YEAR_2 — AVAILABLE
- S07 — Gita Menon — UTILITY — YEAR_3 — AVAILABLE
- S08 — Harish Patel — FORWARD — YEAR_2 — UNAVAILABLE
- S09 — Imani Joseph — GOALKEEPER — YEAR_3 — AVAILABLE

Preserve this roster order in the selection display.

The built-in/default selection must be:

S01, S02, S03, S04, S05, S06, S07

---

## 5. Player Data Rules

Each roster row must have:

- One unique non-blank Player ID
- One position:
  - GOALKEEPER
  - DEFENDER
  - FORWARD
  - UTILITY
- One cohort:
  - YEAR_2
  - YEAR_3
- Availability:
  - AVAILABLE
  - UNAVAILABLE

Selected player IDs must refer to the fixed roster and must be distinct.

If an unknown or repeated selected ID is encountered:

- Report INVALID_SELECTION_REFERENCE
- Clear earlier rule results and counts

---

## 6. Squad Validation Rules

A valid squad must have:

1. Exactly 7 distinct selected players.
2. Exactly 1 selected goalkeeper.
3. At least 2 selected defenders.
4. At least 2 selected forwards.
5. No selected unavailable player.
6. No more than 4 selected YEAR_2 players.
7. No more than 4 selected YEAR_3 players.

UTILITY players count toward:

- Total squad size
- Cohort totals

UTILITY players do not count toward:

- Defender minimum
- Forward minimum

---

## 7. Independent Validation

Every squad rule must be evaluated independently.

Do NOT stop validation after the first failed rule.

Collect all applicable violations and display them in the required order.

Required violation order:

1. SQUAD_SIZE_MUST_BE_7
2. GOALKEEPER_COUNT_MUST_BE_1
3. MINIMUM_DEFENDERS_NOT_MET
4. MINIMUM_FORWARDS_NOT_MET
5. PLAYER_UNAVAILABLE: <ID> for each unavailable selected player, in roster order
6. COHORT_LIMIT_EXCEEDED: <cohort> has <count>, maximum 4

Cohort violations must be checked in:

YEAR_2
YEAR_3

order.

---

## 8. Validation Result

Show:

VALID

only when there are no violations.

Otherwise show:

INVALID

with the complete ordered list of applicable violations.

Counts and rule states must always represent the current selection.

They must never display stale values from a previous validation.

---

## 9. Required Interface

Create one attractive primary browser screen containing:

- Application title
- Fixed local roster
- Player selection controls
- Selected-player count
- Position counts
- Cohort counts
- Rule summary
- Validate Squad action
- Validation result
- Violation messages
- Sample/reset controls

Keep the interface clean, readable, responsive, and professional.

Do not add unnecessary functionality.

---

## 10. Required Acceptance Tests

### Test 1 — Baseline Valid Squad

Default/built-in selection:

S01, S02, S03, S04, S05, S06, S07

Expected:

VALID

Expected counts:

- Squad size = 7
- GOALKEEPER = 1
- DEFENDER = 2
- FORWARD = 2
- UTILITY = 2
- YEAR_2 = 4
- YEAR_3 = 3

No unavailable player is selected.

---

### Test 2 — Replace S07 with S08

Start with the baseline selection.

Replace:

S07 → S08

Selected players:

S01, S02, S03, S04, S05, S06, S08

Expected:

INVALID

Expected violations, exactly in this order:

1. PLAYER_UNAVAILABLE: S08
2. COHORT_LIMIT_EXCEEDED: YEAR_2 has 5, maximum 4

The size, goalkeeper, defender, and forward checks must remain satisfied.

Both violations must be reported.

Do not stop after the first violation.

---

### Test 3 — Six Players

Reset to the baseline.

Deselect only S07.

Expected:

- Squad size = 6
- INVALID
- Exactly SQUAD_SIZE_MUST_BE_7

No additional violation should be reported for this required scenario.

---

### Test 4 — Reset

Reset the application again.

Expected:

- S01 through S07 selected
- Squad size = 7
- Original valid counts restored
- VALID
- No previous INVALID message remains

All roster selection, counts, rule states, overall status, and reset/sample actions must remain synchronized.

---

## 11. Code Quality

Keep the code:

- Simple
- Readable
- Maintainable
- Easy to explain
- Easy to test
- Easy to modify during a live interview

Prefer:

- Clear variable names
- Small focused functions
- Separation of UI handling and validation logic
- Reusable validation functions
- Minimal necessary comments

Avoid unnecessary:

- Abstractions
- Classes
- Libraries
- Architecture layers
- Frameworks
- Duplicate logic

---

## 12. AI-Assisted Development

Use AI as a coding and reasoning assistant, but verify all generated work.

Development should follow this workflow:

1. Understand the requirements.
2. Design before coding.
3. Implement incrementally.
4. Test continuously.
5. Review and understand generated code.
6. Refine using specific prompts.
7. Document important prompts and iterations.

When making changes:

- Preserve existing correct functionality.
- Make the smallest appropriate change.
- Do not add unrelated features.
- Explain the reason for important changes.
- Verify the acceptance tests after meaningful changes.

---

## 13. Scope Control

Do not add features outside the problem statement.

Do not implement:

- Player recommendations
- Best-team selection
- Squad optimization
- Player ranking
- Login/signup
- User accounts
- Database persistence
- Match scheduling
- Tournament management
- Booking
- Payments
- Machine learning
- Player prediction
- External APIs

An optional visual formation view may only be considered after all required functionality is complete and correct.

---

## 14. Final Evaluation Goal

The final project should demonstrate:

- Correct understanding of the requirements
- A clear 3–5 step implementation plan
- Appropriate technology selection
- Effective AI-assisted development
- Correct independent rule validation
- Proper acceptance testing
- Clean and understandable UI
- Clear design decisions
- Ability to explain the implementation
- Ability to make a small live modification with AI assistance

The goal is a correct, simple, reliable, and explainable solution rather than a technically complex solution.
