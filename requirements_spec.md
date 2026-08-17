# Sports Squad Constraint Checker — Formal Requirements Specification
## Step 1 Analysis Output

> **Source of Truth**: `CLAUDE.md` (distilled from the official problem statement PDF and `STUDENT_GUIDE.pdf`)
> **Verified**: PDF title confirmed as "SI26_P07: Sports Squad Constraint Checker" via CMap font decoding. PDF metadata: created 2026-08-12.

---

## A. Formal Requirements Specification

### A.1 Application Overview

The Sports Squad Constraint Checker is a **browser-based, client-side, rule-based validation tool** for an inter-hostel futsal match.

- **User action**: manually select players from the fixed roster
- **Application action**: validate the selection against all squad rules
- **Output**: VALID or INVALID, with ordered violation messages if INVALID
- The application is **NOT** an optimizer, recommender, or scheduler

---

### A.2 Fixed Nine-Player Roster

The roster is fixed and local (hardcoded). The **exact** nine players are:

| ID  | Name          | Position   | Cohort | Availability |
|-----|---------------|------------|--------|--------------|
| S01 | Aditi Rao     | GOALKEEPER | YEAR_2 | AVAILABLE    |
| S02 | Bilal Khan    | DEFENDER   | YEAR_2 | AVAILABLE    |
| S03 | Chitra Nair   | DEFENDER   | YEAR_3 | AVAILABLE    |
| S04 | Deepak Shah   | FORWARD    | YEAR_2 | AVAILABLE    |
| S05 | Esha Roy      | FORWARD    | YEAR_3 | AVAILABLE    |
| S06 | Farhan Das    | UTILITY    | YEAR_2 | AVAILABLE    |
| S07 | Gita Menon    | UTILITY    | YEAR_3 | AVAILABLE    |
| S08 | Harish Patel  | FORWARD    | YEAR_2 | UNAVAILABLE  |
| S09 | Imani Joseph  | GOALKEEPER | YEAR_3 | AVAILABLE    |

**Rules for player data:**
- Each player has exactly one: unique non-blank ID, one position, one cohort, one availability status
- Valid positions: GOALKEEPER, DEFENDER, FORWARD, UTILITY
- Valid cohorts: YEAR_2, YEAR_3
- Valid availability: AVAILABLE, UNAVAILABLE
- Roster order must be preserved in the selection display (S01 to S09)

---

### A.3 Default (Built-In) Selection

The built-in/default/reset selection must be:

```
S01, S02, S03, S04, S05, S06, S07
```

(the first seven players in roster order)

---

### A.4 Squad Validation Rules

All seven rules must be evaluated **independently** — do NOT short-circuit after the first failure.

| # | Rule | Violation Code |
|---|------|----------------|
| 1 | Squad must have exactly 7 distinct selected players | SQUAD_SIZE_MUST_BE_7 |
| 2 | Squad must have exactly 1 goalkeeper | GOALKEEPER_COUNT_MUST_BE_1 |
| 3 | Squad must have at least 2 defenders | MINIMUM_DEFENDERS_NOT_MET |
| 4 | Squad must have at least 2 forwards | MINIMUM_FORWARDS_NOT_MET |
| 5 | No selected player may be UNAVAILABLE | PLAYER_UNAVAILABLE: ID |
| 6 | No more than 4 YEAR_2 players selected | COHORT_LIMIT_EXCEEDED: YEAR_2 has N, maximum 4 |
| 7 | No more than 4 YEAR_3 players selected | COHORT_LIMIT_EXCEEDED: YEAR_3 has N, maximum 4 |

**UTILITY counting rules:**

UTILITY players COUNT TOWARD:
- Total squad size
- Cohort totals (YEAR_2 or YEAR_3)

UTILITY players do NOT COUNT TOWARD:
- Defender minimum
- Forward minimum

---

### A.5 Selection Reference Validation

Before applying squad rules, the selected IDs must be validated:
- Every selected ID must refer to a player in the fixed roster
- All selected IDs must be distinct (no duplicates)
- If any ID is unknown or repeated: report `INVALID_SELECTION_REFERENCE`
- When `INVALID_SELECTION_REFERENCE` is triggered: clear all earlier rule results and counts

---

### A.6 Required Violation Message Format

Each violation uses this **exact** message format:

| Violation | Exact Message |
|-----------|---------------|
| Squad size wrong | SQUAD_SIZE_MUST_BE_7 |
| Wrong goalkeeper count | GOALKEEPER_COUNT_MUST_BE_1 |
| Defender minimum not met | MINIMUM_DEFENDERS_NOT_MET |
| Forward minimum not met | MINIMUM_FORWARDS_NOT_MET |
| Unavailable player selected | PLAYER_UNAVAILABLE: S08 (replace ID) |
| Cohort limit exceeded | COHORT_LIMIT_EXCEEDED: YEAR_2 has 5, maximum 4 |
| Bad selection reference | INVALID_SELECTION_REFERENCE |

---

### A.7 Required Violation Ordering

Violations must appear in this **exact** order:

1. SQUAD_SIZE_MUST_BE_7
2. GOALKEEPER_COUNT_MUST_BE_1
3. MINIMUM_DEFENDERS_NOT_MET
4. MINIMUM_FORWARDS_NOT_MET
5. PLAYER_UNAVAILABLE: ID — one per unavailable selected player, in roster order
6. COHORT_LIMIT_EXCEEDED: YEAR_2 has N, maximum 4 (if applicable)
7. COHORT_LIMIT_EXCEEDED: YEAR_3 has N, maximum 4 (if applicable)

YEAR_2 cohort violation is always reported before YEAR_3.

---

### A.8 Validation Result Display

- Show **VALID** only when there are zero violations
- Show **INVALID** with the complete ordered list of violations when any violation exists
- Counts and rule states must always reflect the **current** selection — never stale values

---

### A.9 Required UI Elements

One single primary browser screen must contain:

1. Application title
2. Fixed local roster display
3. Player selection controls (checkboxes or similar)
4. Selected-player count
5. Position counts (GOALKEEPER, DEFENDER, FORWARD, UTILITY)
6. Cohort counts (YEAR_2, YEAR_3)
7. Rule summary display
8. "Validate Squad" action button
9. Validation result display (VALID / INVALID)
10. Violation messages (ordered)
11. Sample/reset controls

Interface must be: clean, readable, responsive, professional.

---

### A.10 Reset and Sample Behavior

- **Reset**: restore the built-in selection (S01-S07), restore valid counts, show VALID, clear any previous INVALID message
- **Sample**: same result as reset — the sample IS the baseline S01-S07 selection
- After reset: all UI elements must be synchronized

---

### A.11 Technology Stack

- HTML + CSS + Vanilla JavaScript only
- No React, Vue, Angular, Node.js, Express, databases, APIs, authentication
- No external libraries or frameworks
- Runs entirely in the browser (client-side only)

---

## B. Implementation Checklist

### B.1 Data
- [ ] Hardcode all 9 players with exact IDs, names, positions, cohorts, and availability
- [ ] Maintain roster in S01-S09 order in all displays

### B.2 Selection Logic
- [ ] Allow user to select/deselect individual players
- [ ] Default selection on load: S01-S07
- [ ] Track which players are currently selected
- [ ] Selected player IDs are distinct (checkboxes prevent duplicates by design)

### B.3 Reference Validation
- [ ] Before applying rules, check all selected IDs exist in roster and are distinct
- [ ] If reference invalid: show INVALID_SELECTION_REFERENCE and clear rule results

### B.4 Count Calculations
- [ ] Total selected count
- [ ] Goalkeeper count (UTILITY does not count)
- [ ] Defender count (UTILITY does not count)
- [ ] Forward count (UTILITY does not count)
- [ ] UTILITY count (separate display)
- [ ] YEAR_2 count (UTILITY counts)
- [ ] YEAR_3 count (UTILITY counts)
- [ ] Counts must update live and never show stale values

### B.5 Rule Evaluation
- [ ] Evaluate ALL 7 rules independently (no early exit)
- [ ] Rule 1: selected count == 7
- [ ] Rule 2: goalkeeper count == 1
- [ ] Rule 3: defender count >= 2
- [ ] Rule 4: forward count >= 2
- [ ] Rule 5: no UNAVAILABLE player in selection
- [ ] Rule 6: YEAR_2 count <= 4
- [ ] Rule 7: YEAR_3 count <= 4

### B.6 Result Display
- [ ] Show VALID when no violations
- [ ] Show INVALID with ALL violations when any exist
- [ ] Violations appear in the required order
- [ ] PLAYER_UNAVAILABLE messages listed in roster order
- [ ] COHORT_LIMIT_EXCEEDED messages: YEAR_2 first, then YEAR_3

### B.7 UI Elements
- [ ] Application title present
- [ ] Roster displayed
- [ ] Player selection controls present
- [ ] Selected-player count displayed
- [ ] Position counts displayed
- [ ] Cohort counts displayed
- [ ] Rule summary displayed
- [ ] Validate Squad button present and functional
- [ ] Validation result displayed
- [ ] Violation messages displayed
- [ ] Reset/sample controls present and functional

### B.8 Reset Behavior
- [ ] Reset restores S01-S07 selection
- [ ] Reset restores valid counts
- [ ] Reset shows VALID
- [ ] Reset removes any previous INVALID messages
- [ ] All UI elements synchronized after reset

### B.9 Code Quality
- [ ] Simple, readable, maintainable code
- [ ] Clear variable names
- [ ] Small focused functions
- [ ] UI handling separated from validation logic
- [ ] Reusable validation functions
- [ ] No unnecessary abstractions, classes, or libraries
- [ ] Easy to explain during a live interview
- [ ] Easy to modify during a live interview

---

## C. Implementation Pitfalls to Avoid

1. **Short-circuit validation** — Do NOT stop checking rules after the first violation. All rules must be evaluated independently and all violations collected.

2. **Wrong UTILITY counting** — UTILITY players count toward squad size and cohort totals, but NOT toward defender or forward minimums. This is the most common logical error.

3. **Wrong violation order** — Violations must appear in the exact specified order. Do not sort alphabetically or by severity.

4. **PLAYER_UNAVAILABLE ordering** — If multiple unavailable players are selected, report each in roster order (S01 before S02, etc.), not in click order.

5. **Cohort violation order** — YEAR_2 must always come before YEAR_3 in the violation list.

6. **Stale counts** — Counts and rule states must always reflect the current selection. Never display counts from a previous validation.

7. **Off-by-one in cohort limit** — The maximum is 4 (not 5). The rule triggers when count > 4, i.e., count >= 5.

8. **Invalid reference not clearing results** — When INVALID_SELECTION_REFERENCE is triggered, earlier rule results and counts must be cleared.

9. **Reset not clearing INVALID messages** — After reset, all previous violation messages must be removed.

10. **UTILITY vs. position counts confusion** — When displaying position counts, show UTILITY count separately. UTILITY players do not satisfy defender or forward minimums.

11. **Wrong default selection on load** — The app must start (load) with S01-S07 selected, showing VALID.

12. **Not showing VALID on initial load** — The initial state should show the correct counts and VALID for the default selection.

13. **Adding out-of-scope features** — No recommendations, no automatic selection, no best-team generation.

14. **Using a framework** — Only HTML, CSS, vanilla JavaScript. No React, Vue, etc.

---

## D. Acceptance Test Summary

### Test 1 — Baseline Valid Squad

| Attribute | Value |
|-----------|-------|
| Selection | S01, S02, S03, S04, S05, S06, S07 |
| Expected result | VALID |
| Squad size | 7 |
| GOALKEEPER | 1 (S01) |
| DEFENDER | 2 (S02, S03) |
| FORWARD | 2 (S04, S05) |
| UTILITY | 2 (S06, S07) |
| YEAR_2 | 4 (S01, S02, S04, S06) |
| YEAR_3 | 3 (S03, S05, S07) |
| Unavailable selected | None |

### Test 2 — Replace S07 with S08

| Attribute | Value |
|-----------|-------|
| Selection | S01, S02, S03, S04, S05, S06, S08 |
| Expected result | INVALID |
| Violation 1 | PLAYER_UNAVAILABLE: S08 |
| Violation 2 | COHORT_LIMIT_EXCEEDED: YEAR_2 has 5, maximum 4 |
| SQUAD_SIZE_MUST_BE_7 | NOT triggered (still 7 players) |
| GOALKEEPER_COUNT_MUST_BE_1 | NOT triggered |
| MINIMUM_DEFENDERS_NOT_MET | NOT triggered |
| MINIMUM_FORWARDS_NOT_MET | NOT triggered |
| Key constraint | BOTH violations must be reported — no early exit |

### Test 3 — Six Players (Deselect S07 from Baseline)

| Attribute | Value |
|-----------|-------|
| Selection | S01, S02, S03, S04, S05, S06 |
| Expected result | INVALID |
| Expected violations | SQUAD_SIZE_MUST_BE_7 ONLY |
| Squad size | 6 |
| Note | No additional violations should be reported for this specific scenario |

### Test 4 — Reset

| Attribute | Value |
|-----------|-------|
| Action | Click Reset (from any state) |
| Expected result | S01-S07 selected, counts restored, VALID displayed, no previous INVALID messages remain |
| All elements synchronized | Selection, counts, rule states, overall status |

---

## E. What Must Be Completed Before Moving to Step 2

1. This requirements specification has been reviewed and approved.
2. All nine players, their positions, cohorts, and availability statuses are understood.
3. All seven validation rules are clearly understood, including UTILITY counting semantics.
4. The required violation ordering is understood.
5. All four acceptance test scenarios and their expected results are understood.
6. The reset behavior is understood.
7. The complete list of required UI elements is understood.
8. The technology constraints (HTML/CSS/vanilla JS only) are accepted.
9. Out-of-scope features are identified and will be avoided.
10. The INVALID_SELECTION_REFERENCE contract is understood.

---

## F. Ambiguities and Conflicts

### F.1 Identified Ambiguities

**A1 — "Sample" vs. "Reset" behavior**
CLAUDE.md mentions "Sample/reset controls" together, and separately "Reset and built-in sample behavior." The sample appears to be the same as the baseline S01-S07 selection.
Resolution: Treat Sample and Reset as producing the same state — S01-S07 selected, VALID displayed.

**A2 — Whether counts update live or only after clicking "Validate"**
CLAUDE.md says counts must "always represent the current selection" and "never display stale values" — implying live updates.
Resolution: Counts (player count, position counts, cohort counts) must update immediately when the selection changes, without requiring a button click.

**A3 — Whether validation result updates live or only on button click**
CLAUDE.md specifies a "Validate Squad action" button, suggesting validation is triggered by a click.
Recommended resolution: Validation result only updates when the Validate Squad button is clicked. Counts update live. This matches the UI elements list.

**A4 — Rule summary update frequency**
CLAUDE.md lists "Rule summary" as a required UI element. Its update frequency is not specified.
Resolution: Design decision for Step 2. Rule summary can show the current state of each rule based on the current selection.

**A5 — INVALID_SELECTION_REFERENCE and count display**
CLAUDE.md says to "Clear earlier rule results and counts." "Counts" is ambiguous.
Resolution: Zero or hide the counts when reference is invalid, to avoid displaying misleading numbers.

### F.2 No Significant Conflicts Found

CLAUDE.md and HISTORY.md agree on all roster data, rules, and acceptance tests. The PDF title "SI26_P07: Sports Squad Constraint Checker" was confirmed via direct CMap font decoding. No conflicts between documents were found.

---

## G. Scope Summary

### In Scope
- Fixed 9-player roster display
- Manual player selection via checkboxes
- 7 squad validation rules evaluated independently
- Ordered violation message display
- VALID/INVALID result display
- Live count updates (selected count, position counts, cohort counts)
- Reset / sample to default selection (S01-S07)
- INVALID_SELECTION_REFERENCE handling
- Single browser screen, HTML + CSS + Vanilla JavaScript

### Explicitly Out of Scope
- Player recommendations
- Best-team selection or optimization
- Player ranking
- Login/signup or user accounts
- Database persistence
- Match scheduling or tournament management
- Booking or payments
- Machine learning or player prediction
- External APIs
- Automatic player selection
- Squad comparison features
- Substitution tracking
- Formation/visual lineup view (optional only after all required features complete)
