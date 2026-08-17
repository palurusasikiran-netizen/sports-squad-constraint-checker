# Sports Squad Constraint Checker

A browser-based validation tool for checking whether a manually selected
inter-hostel futsal squad satisfies all the required squad constraints.

## Live Demo

[Open Sports Squad Constraint Checker](https://palurusasikiran-netizen.github.io/sports-squad-constraint-checker/)

## Problem Overview

The application is designed to validate a selected futsal squad from a
fixed roster of players.

The user manually selects and deselects players, while the application
calculates the current squad statistics and validates the selection against
all required constraints.

The application is a validation tool only. It does not recommend, optimize,
schedule, or automatically select players.

## Key Features

- Fixed roster of 9 players with predefined player information
- Manual player selection and deselection
- Live squad statistics
- Position-wise player counts
- Cohort-wise player counts
- Validation of all required squad constraints
- Reports all applicable violations together
- Displays violations in the required order
- Clear VALID / INVALID result
- Built-in Load Sample functionality
- Reset functionality
- Simple browser-based interface

## Validation Rules

The selected squad is validated against the following rules:

1. Squad size must be exactly 7 players.
2. Exactly 1 goalkeeper must be selected.
3. At least 2 defenders must be selected.
4. At least 2 forwards must be selected.
5. No unavailable player can be selected.
6. At most 4 YEAR_2 players can be selected.
7. At most 4 YEAR_3 players can be selected.

All applicable violations are reported together instead of stopping after
the first failed rule.

## Fixed Player Roster

| ID  | Player       | Position   | Cohort  | Availability |
|-----|--------------|------------|---------|--------------|
| S01 | Aditi Rao    | GOALKEEPER | YEAR_2  | Available    |
| S02 | Bilal Khan   | DEFENDER   | YEAR_2  | Available    |
| S03 | Chitra Nair  | DEFENDER   | YEAR_3  | Available    |
| S04 | Deepak Shah  | FORWARD    | YEAR_2  | Available    |
| S05 | Esha Roy     | FORWARD    | YEAR_3  | Available    |
| S06 | Farhan Das   | UTILITY    | YEAR_2  | Available    |
| S07 | Gita Menon   | UTILITY    | YEAR_3  | Available    |
| S08 | Harish Patel | FORWARD    | YEAR_2  | Unavailable  |
| S09 | Imani Joseph | GOALKEEPER | YEAR_3  | Available    |

## Default Valid Squad

The application starts with the following valid selection:

**S01, S02, S03, S04, S05, S06, S07**

This produces:

- Squad size: 7
- Goalkeepers: 1
- Defenders: 2
- Forwards: 2
- Utility: 2
- YEAR_2: 4
- YEAR_3: 3

Therefore, the squad is **VALID**.

## Validation Examples

### Valid Case

**Selection:** S01–S07

**Result:** VALID

All seven validation rules are satisfied.

### Multiple Violations

**Selection:** S01–S06 + S08

**Result:** INVALID

Violations include:

- `PLAYER_UNAVAILABLE: S08`
- `COHORT_LIMIT_EXCEEDED: YEAR_2 has 5, maximum 4`

The violations are displayed in the required order.

### Squad Size Violation

**Selection:** S01–S06

**Result:** INVALID

Violation:

- `SQUAD_SIZE_MUST_BE_7`

## Load Sample

The **Load Sample** button restores the built-in valid squad in one action.

It demonstrates the required baseline selection:

**S01–S07 → VALID**

with the required squad size, position counts, and cohort counts.

## Reset

The **Reset** button restores the application to its original valid state.

It also clears any previous validation result or invalid messages so that
the application returns to a clean baseline.

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript

No frameworks, backend, database, or external libraries are required.

## How to Run

### Option 1 — Run Locally

1. Clone or download this repository.
2. Open the project folder.
3. Open `index.html` in a web browser.
4. Select or deselect players to test different squad combinations.
5. Click **Validate Squad** to validate the current selection.

### Option 2 — Live Demo

The application can be accessed through the project's GitHub Pages
deployment.

## Project Structure

```text
sports-squad-constraint-checker/
│
├── index.html
├── style.css
├── script.js
│
├── documentation/
│   ├── step-1-requirements-analysis.md
│   ├── step-2-application-design.md
│   ├── step-3-implementation.md
│   ├── step-4-verification.md
│   └── step-5-refinement-and-evaluation.md
│
├── requirements_spec.md
├── CLAUDE.md
├── HISTORY.md
│
├── STUDENT_GUIDE.pdf
└── Student_SI26_P07-sports-squad-constraint-checker.pdf
