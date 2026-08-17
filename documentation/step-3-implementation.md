# Step 3 — Implementation

## 1. Purpose

This document records the AI-assisted implementation phase
of the Sports Squad Constraint Checker project.

The approved Step 1 requirements and Step 2 application design
were used as the basis for implementation.

---

## 2. Prompt Given to AI

## Step 3 — Implement the Validation Workflow

Now proceed to Step 3 — Implement the Validation Workflow.

Before writing code, read and use:

1. CLAUDE.md
2. HISTORY.md
3. documentation/step-1-requirements-analysis.md
4. documentation/step-2-application-design.md
5. requirements_spec.md
6. STUDENT_GUIDE.pdf
7. Student_SI26_P07-sports-squad-constraint-checker.pdf

The approved Step 1 requirements and Step 2 design are the source of truth.

Now implement the application according to the approved requirements and
design.

Use only:

- HTML
- CSS
- Vanilla JavaScript

Create the following application files:

- index.html
- style.css
- script.js

Implement all required functionality, including:

- Fixed nine-player roster
- Manual player selection using checkboxes
- Live squad, position, and cohort counts
- Validate Squad button
- Independent evaluation of all 7 validation rules
- Exact required violation messages
- Exact required violation ordering
- VALID/INVALID result display
- Reset behavior
- Required baseline/sample behavior

Important constraints:

- Do not add features outside the project scope.
- Do not recommend or optimize a squad.
- Do not automatically select a squad.
- Do not use a backend.
- Do not use a database.
- Do not use an API.
- Do not use a frontend framework.
- Do not use unnecessary libraries.
- Do not use early return/break logic that prevents any of the 7 validation
  rules from being evaluated.
- Preserve the exact roster, validation rules, message formats, and ordering
  from the requirements.
- Keep the implementation simple, readable, and easy to explain during
  evaluation.
- Follow the approved Step 2 design.
- Do not change the requirements or design unless a genuine contradiction
  is discovered.

Implementation requirements:

1. Store the fixed roster in the JavaScript `ROSTER` array.
2. Generate the player selection interface from the roster.
3. Allow the user to select and deselect players.
4. Update the required counts whenever the selection changes.
5. Validate the selected squad when the Validate Squad button is used.
6. Evaluate all 7 validation rules independently.
7. Collect all applicable violations.
8. Display violations in the exact required order.
9. Generate PLAYER_UNAVAILABLE violations in roster order.
10. Display VALID when there are no violations.
11. Display INVALID when one or more violations exist.
12. Implement the required Reset behavior.
13. Implement the required baseline/sample behavior.

After implementation:

1. Review index.html, style.css, and script.js.
2. Verify that the implementation follows the approved Step 2 design.
3. Check the validation logic against requirements_spec.md.
4. Check the required acceptance scenarios.
5. Report the files created and the important implementation decisions.
6. Do not proceed to Step 4 until Step 3 implementation is complete.

Do not introduce unnecessary complexity or additional features.

---

## 3. Step 3 Implementation Output

## Step 3 — Implementation Complete

### Files Created

| File | Purpose |
|---|---|
| `index.html` | UI shell containing the required application interface |
| `style.css` | Application styling, layout, responsive behavior, and VALID/INVALID presentation |
| `script.js` | Roster data, application logic, count calculation, validation logic, and DOM interaction |

### Key Implementation Decisions

| Decision | Implementation |
|---|---|
| Single source of truth | `ROSTER` array in `script.js`; player rows are generated from the roster |
| Player selection | Checkboxes allow the user to manually select and deselect players |
| Count calculation | Counts update whenever a checkbox `change` event occurs |
| Validation | Validation runs through the Validate Squad workflow |
| No early exit | All 7 validation rules are evaluated independently |
| Violation collection | Applicable violations are collected instead of stopping at the first violation |
| PLAYER_UNAVAILABLE order | `ROSTER` is iterated so unavailable-player messages follow roster order |
| Result display | Displays VALID when there are no violations and INVALID when violations exist |
| Reset | Reset restores the required baseline state |
| Technology | HTML, CSS, and Vanilla JavaScript only |

### Implemented Functionality

The application now includes:

- Fixed nine-player roster
- Player selection using checkboxes
- Live squad count
- Live position counts
- Live cohort/year counts
- Validate Squad functionality
- All 7 validation rules
- Independent validation of all 7 rules
- Required violation ordering
- PLAYER_UNAVAILABLE roster-order handling
- VALID/INVALID result display
- Reset functionality
- Required baseline/sample behavior

### Acceptance Scenarios Manually Traced During Implementation

#### Test 1 — Baseline

Selection:

S01 + S02 + S03 + S04 + S05 + S06 + S07

Expected:

VALID

Result:

PASS — manually traced during implementation.

---

#### Test 2 — S07 → S08

Selection:

S01 + S02 + S03 + S04 + S05 + S06 + S08

Expected:

INVALID with exactly:

1. `PLAYER_UNAVAILABLE: S08`
2. `COHORT_LIMIT_EXCEEDED: YEAR_2 has 5, maximum 4`

Result:

PASS — manually traced during implementation.

---

#### Test 3 — Six Players

Selection:

S01 + S02 + S03 + S04 + S05 + S06

Expected:

INVALID with:

`SQUAD_SIZE_MUST_BE_7`

Result:

PASS — manually traced during implementation.

---

#### Test 4 — Reset

Action:

Change the player selection and click Reset.

Expected:

- S01–S07 selected
- Squad size = 7
- Result = VALID
- No stale violation messages

Result:

PASS — manually traced during implementation.

---

## 4. Step 3 Review Status

Status: COMPLETED — IMPLEMENTATION READY FOR FORMAL ACCEPTANCE TESTING

The implementation was completed according to the approved Step 1
requirements and Step 2 application design.

The following files were created:

- `index.html`
- `style.css`
- `script.js`

The required acceptance scenarios were manually traced during
implementation.

Formal browser-based acceptance testing is the next step and will be
performed separately in Step 4.

Implementation must not be considered formally verified until the
required Step 4 browser acceptance tests have been completed.