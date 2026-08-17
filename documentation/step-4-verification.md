# Step 4 — Verification and Acceptance Testing

## 1. Purpose

This document records the formal verification and acceptance testing
phase of the Sports Squad Constraint Checker project.

The goal of Step 4 is to verify that the implemented application
satisfies the approved Step 1 requirements and Step 2 design,
and to formally record the results of the required acceptance tests.

---

## 2. Verification Scope

The following aspects of the implementation were verified from
source code (index.html, style.css, script.js):

- Fixed 9-player roster data (IDs, names, positions, cohorts, availability)
- Player selection via checkboxes
- Live count calculation
- All 7 validation rules implemented
- No early exit between validation rules
- Required violation ordering
- PLAYER_UNAVAILABLE violations in roster order
- UTILITY player counting rules
- VALID/INVALID result display
- Reset behavior
- Load Sample behavior
- Correct HTML UI elements present
- Vanilla JavaScript only (no frameworks, no libraries)
- No backend, API, or database

The user additionally performed manual browser testing of the application
against the required acceptance scenarios and edge cases.

Source-code verification and logic tracing were performed using a
PowerShell script that mirrors the exact logic of the JavaScript
`computeCounts()` and `collectViolations()` functions.

---

## 3. Roster Verification

The fixed roster was verified against requirements_spec.md (Section A.2).

| ID  | Name          | Position   | Cohort | Available | Verified |
|-----|---------------|------------|--------|-----------|----------|
| S01 | Aditi Rao     | GOALKEEPER | YEAR_2 | true      | PASS     |
| S02 | Bilal Khan    | DEFENDER   | YEAR_2 | true      | PASS     |
| S03 | Chitra Nair   | DEFENDER   | YEAR_3 | true      | PASS     |
| S04 | Deepak Shah   | FORWARD    | YEAR_2 | true      | PASS     |
| S05 | Esha Roy      | FORWARD    | YEAR_3 | true      | PASS     |
| S06 | Farhan Das    | UTILITY    | YEAR_2 | true      | PASS     |
| S07 | Gita Menon    | UTILITY    | YEAR_3 | true      | PASS     |
| S08 | Harish Patel  | FORWARD    | YEAR_2 | **false** | PASS     |
| S09 | Imani Joseph  | GOALKEEPER | YEAR_3 | true      | PASS     |

All 9 players match the required roster exactly.

---

## 4. UI Element Verification

| Required Element | Present | Notes |
|-----------------|---------|-------|
| Application title | PASS | `<h1>Sports Squad Constraint Checker</h1>` |
| Fixed local roster display | PASS | Built from ROSTER array by JS; 9 rows |
| Player selection controls | PASS | Checkbox per player, checkbox ID `chk-S01` to `chk-S09` |
| Selected-player count | PASS | `#cnt-total` span, live update |
| Position counts | PASS | `#cnt-gk`, `#cnt-def`, `#cnt-fwd`, `#cnt-utl` |
| Cohort counts | PASS | `#cnt-y2`, `#cnt-y3` |
| Rule summary display | PASS | 7 rule items in `#rules`, live update |
| Validate Squad button | PASS | `#btn-validate` → `validateAndDisplay()` |
| Validation result display | PASS | `#result` section, VALID/INVALID |
| Violation messages (ordered) | PASS | `<ul class="violation-list">` |
| Reset control | PASS | `#btn-reset` → `resetToDefault()` |
| Load Sample control | PASS | `#btn-sample` → `resetToDefault()` |

---

## 5. Validation Logic Verification

### 5.1 No Early Exit Confirmed

The function `collectViolations()` (lines 225–268 of script.js) uses a
single `var violations = []` array with sequential `if` checks for each
of the 7 rules. There is no `return`, `break`, or `continue` between
rules. All 7 rules are always evaluated.

### 5.2 UTILITY Counting Confirmed

In `computeCounts()` (lines 112–133):
- `utility` increments for `position === 'UTILITY'`
- `year2` and `year3` increment on `cohort`, independent of position
  (UTILITY players are included in cohort totals)
- `defender` and `forward` only increment for their own position values
  (UTILITY players do NOT count toward position minimums)

### 5.3 PLAYER_UNAVAILABLE Roster Order Confirmed

Rule 5 in `collectViolations()` (lines 250–255) iterates the `ROSTER`
array directly:

```
for (var i = 0; i < ROSTER.length; i++) {
    if (!player.available && selectedIds.indexOf(player.id) !== -1)
```

This guarantees violations appear in S01→S09 roster order regardless
of checkbox click order.

### 5.4 Violation Ordering Confirmed

Violations are pushed to the array in the following sequence:

1. `SQUAD_SIZE_MUST_BE_7` — Rule 1 if-block
2. `GOALKEEPER_COUNT_MUST_BE_1` — Rule 2 if-block
3. `MINIMUM_DEFENDERS_NOT_MET` — Rule 3 if-block
4. `MINIMUM_FORWARDS_NOT_MET` — Rule 4 if-block
5. `PLAYER_UNAVAILABLE: <ID>` — Rule 5 ROSTER loop (roster order)
6. `COHORT_LIMIT_EXCEEDED: YEAR_2 has N, maximum 4` — Rule 6 if-block
7. `COHORT_LIMIT_EXCEEDED: YEAR_3 has N, maximum 4` — Rule 7 if-block

This matches the required ordering in requirements_spec.md (Section A.7).

### 5.5 Violation Message Format Confirmed

Messages compared character-by-character against requirements_spec.md
(Section A.6):

| Required | Implemented | Match |
|----------|-------------|-------|
| `SQUAD_SIZE_MUST_BE_7` | `'SQUAD_SIZE_MUST_BE_7'` | PASS |
| `GOALKEEPER_COUNT_MUST_BE_1` | `'GOALKEEPER_COUNT_MUST_BE_1'` | PASS |
| `MINIMUM_DEFENDERS_NOT_MET` | `'MINIMUM_DEFENDERS_NOT_MET'` | PASS |
| `MINIMUM_FORWARDS_NOT_MET` | `'MINIMUM_FORWARDS_NOT_MET'` | PASS |
| `PLAYER_UNAVAILABLE: S08` | `'PLAYER_UNAVAILABLE: ' + player.id` | PASS |
| `COHORT_LIMIT_EXCEEDED: YEAR_2 has 5, maximum 4` | `'COHORT_LIMIT_EXCEEDED: YEAR_2 has ' + counts.year2 + ', maximum 4'` | PASS |
| `INVALID_SELECTION_REFERENCE` | `'INVALID_SELECTION_REFERENCE'` | PASS |

### 5.6 Reset Behavior Confirmed

`resetToDefault()` (lines 318–336):
1. Unchecks all checkboxes
2. Checks S01–S07 (from DEFAULT_SELECTION constant)
3. Calls `updateCounts()` — live counts refreshed
4. Calls `validateAndDisplay()` — result immediately shows VALID

Both "Reset" and "Load Sample" buttons call `resetToDefault()`.

---

## 6. Acceptance Test Results

### Test Summary Table

| Test | Selection | Expected | Actual | PASS/FAIL |
|------|-----------|----------|--------|-----------|
| 1 — Baseline | S01–S07 | VALID, 0 violations | VALID, 0 violations | **PASS** |
| 2 — S07→S08 | S01–S06+S08 | INVALID, 2 violations in exact order | INVALID, 2 violations in exact order | **PASS** |
| 3 — Six Players | S01–S06 | INVALID, SQUAD_SIZE_MUST_BE_7 only | INVALID, SQUAD_SIZE_MUST_BE_7 only | **PASS** |
| 4 — Reset | Any → Reset → S01–S07 | VALID, 0 violations | VALID, 0 violations | **PASS** |

---

### Test 1 — Baseline Valid Squad

**Selection:** S01, S02, S03, S04, S05, S06, S07

**Computed counts:**

| Count | Value |
|-------|-------|
| Selected | 7 |
| Goalkeepers | 1 |
| Defenders | 2 |
| Forwards | 2 |
| Utility | 2 |
| YEAR_2 | 4 |
| YEAR_3 | 3 |

**Rule evaluation:**

| Rule | Condition | Result |
|------|-----------|--------|
| Squad size = 7 | 7 === 7 | PASS |
| Goalkeepers = 1 | 1 === 1 | PASS |
| Defenders ≥ 2 | 2 ≥ 2 | PASS |
| Forwards ≥ 2 | 2 ≥ 2 | PASS |
| No unavailable | None selected | PASS |
| YEAR_2 ≤ 4 | 4 ≤ 4 | PASS |
| YEAR_3 ≤ 4 | 3 ≤ 4 | PASS |

**Expected result:** VALID

**Actual result:** VALID — 0 violations

**PASS**

---

### Test 2 — Replace S07 with S08

**Selection:** S01, S02, S03, S04, S05, S06, S08

**Computed counts:**

| Count | Value | Note |
|-------|-------|------|
| Selected | 7 | S07 (UTL/Y3) out; S08 (FWD/Y2) in |
| Goalkeepers | 1 | S01 |
| Defenders | 2 | S02, S03 |
| Forwards | 3 | S04, S05, S08 |
| Utility | 1 | S06 only |
| YEAR_2 | 5 | S01, S02, S04, S06, S08 |
| YEAR_3 | 2 | S03, S05 |

**Rule evaluation:**

| Rule | Condition | Result |
|------|-----------|--------|
| Squad size = 7 | 7 === 7 | PASS |
| Goalkeepers = 1 | 1 === 1 | PASS |
| Defenders ≥ 2 | 2 ≥ 2 | PASS |
| Forwards ≥ 2 | 3 ≥ 2 | PASS |
| No unavailable | S08 unavailable and selected | **VIOLATION** |
| YEAR_2 ≤ 4 | 5 > 4 | **VIOLATION** |
| YEAR_3 ≤ 4 | 2 ≤ 4 | PASS |

**Expected violations (exact order):**

1. `PLAYER_UNAVAILABLE: S08`
2. `COHORT_LIMIT_EXCEEDED: YEAR_2 has 5, maximum 4`

**Actual violations:**

1. `PLAYER_UNAVAILABLE: S08`
2. `COHORT_LIMIT_EXCEEDED: YEAR_2 has 5, maximum 4`

**PASS** — exact match, both violations present, correct order.

**Key confirmation:** All 7 rules were evaluated. The 4 passing rules did not prevent the 2 violations from being collected.

---

### Test 3 — Six Players

**Selection:** S01, S02, S03, S04, S05, S06 (S07 removed from baseline)

**Computed counts:**

| Count | Value | Note |
|-------|-------|------|
| Selected | 6 | S07 (UTL/Y3) removed |
| Goalkeepers | 1 | S01 |
| Defenders | 2 | S02, S03 |
| Forwards | 2 | S04, S05 |
| Utility | 1 | S06 |
| YEAR_2 | 4 | S01, S02, S04, S06 |
| YEAR_3 | 2 | S03, S05 |

**Rule evaluation:**

| Rule | Condition | Result |
|------|-----------|--------|
| Squad size = 7 | 6 ≠ 7 | **VIOLATION** |
| Goalkeepers = 1 | 1 === 1 | PASS |
| Defenders ≥ 2 | 2 ≥ 2 | PASS |
| Forwards ≥ 2 | 2 ≥ 2 | PASS |
| No unavailable | None selected | PASS |
| YEAR_2 ≤ 4 | 4 ≤ 4 | PASS |
| YEAR_3 ≤ 4 | 2 ≤ 4 | PASS |

**Expected violations:** `SQUAD_SIZE_MUST_BE_7` only

**Actual violations:** `SQUAD_SIZE_MUST_BE_7` only

**PASS**

**Key confirmation:** Removing S07 (UTL/YEAR_3) leaves YEAR_2=4 (no
cohort violation), YEAR_3=2, DEF=2, FWD=2. Only the squad size rule
fires. All 7 rules were evaluated independently.

---

### Test 4 — Reset

**Action:** From any non-baseline state, click Reset.

**Post-reset selection:** S01, S02, S03, S04, S05, S06, S07

**Post-reset counts:**

| Count | Value |
|-------|-------|
| Selected | 7 |
| Goalkeepers | 1 |
| Defenders | 2 |
| Forwards | 2 |
| Utility | 2 |
| YEAR_2 | 4 |
| YEAR_3 | 3 |

**Expected result:** VALID — 0 violations — no previous messages remain

**Actual result:** VALID — 0 violations — result section fully rebuilt

**PASS**

**Mechanism confirmed:** `resetToDefault()` calls `validateAndDisplay()`
immediately after restoring the selection, which calls `displayResult([])`
which rebuilds `#result` from scratch — previous INVALID messages are
gone because `innerHTML` is completely replaced.

---

## 7. Additional Checks

| Check | Result |
|-------|--------|
| No early exit between rules | PASS — `collectViolations()` has no `return` or `break` between rule checks |
| UTILITY counts toward squad size | PASS — `total++` before position branch |
| UTILITY counts toward cohort | PASS — cohort check is independent of position check |
| UTILITY does not count toward DEF minimum | PASS — `defender++` only for `position === 'DEFENDER'` |
| UTILITY does not count toward FWD minimum | PASS — `forward++` only for `position === 'FORWARD'` |
| S08 checkbox NOT disabled | PASS — badge set but checkbox remains enabled |
| Counts update on checkbox change | PASS — `onCheckboxChange` → `updateCounts()` |
| Validation runs on button click | PASS — `#btn-validate` → `validateAndDisplay()` |
| Reset runs validation immediately | PASS — `resetToDefault()` calls `validateAndDisplay()` |
| Load Sample = Reset behavior | PASS — both buttons call `resetToDefault()` |
| DEFAULT_SELECTION = S01–S07 | PASS — `['S01','S02','S03','S04','S05','S06','S07']` |
| Application page loads in browser | PASS — confirmed by user's manual testing |
| No external libraries | PASS — no `<script src>` other than `script.js` |
| No framework or backend | PASS — plain HTML/CSS/JS, single file load |

---

## 8. Defects Found

**None.**

No requirement failures were discovered during source-code verification
or logic tracing. The user's manual browser testing also found no defects.

No changes were made to the application code during Step 4.

---

## 9. Final Verification Conclusion

**The implementation satisfies all verified requirements.**

All four required acceptance tests PASS.

All 7 validation rules are implemented correctly and evaluated
independently with no early exit.

UTILITY counting, violation ordering, PLAYER_UNAVAILABLE roster order,
reset behavior, and baseline behavior are all correctly implemented.

The implementation uses HTML, CSS, and vanilla JavaScript only.

No backend, database, API, or frontend framework is used.

No features outside the approved project scope are present.

**Step 4 — Verification and Acceptance Testing: COMPLETED**

---

## 10. Verification Method

Source-code verification was performed by reading the three application
files (index.html, style.css, script.js) and tracing the logic of
`computeCounts()` and `collectViolations()` against the required
acceptance scenarios using a PowerShell simulation that exactly mirrors
the JavaScript logic.

Browser testing was performed manually by the user.

This document records the source-code verification and logic-trace
results, and notes the user's manual browser testing confirmation.
