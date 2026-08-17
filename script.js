// ═══════════════════════════════════════════════════════════════════
// Sports Squad Constraint Checker — script.js
// ═══════════════════════════════════════════════════════════════════
// Single source of truth for all data and validation logic.
// No frameworks, no external libraries, no backend.
// ═══════════════════════════════════════════════════════════════════

// ── Data ─────────────────────────────────────────────────────────────────────

// Fixed nine-player roster in required order (S01 → S09)
var ROSTER = [
  { id: 'S01', name: 'Aditi Rao',    position: 'GOALKEEPER', cohort: 'YEAR_2', available: true  },
  { id: 'S02', name: 'Bilal Khan',   position: 'DEFENDER',   cohort: 'YEAR_2', available: true  },
  { id: 'S03', name: 'Chitra Nair',  position: 'DEFENDER',   cohort: 'YEAR_3', available: true  },
  { id: 'S04', name: 'Deepak Shah',  position: 'FORWARD',    cohort: 'YEAR_2', available: true  },
  { id: 'S05', name: 'Esha Roy',     position: 'FORWARD',    cohort: 'YEAR_3', available: true  },
  { id: 'S06', name: 'Farhan Das',   position: 'UTILITY',    cohort: 'YEAR_2', available: true  },
  { id: 'S07', name: 'Gita Menon',   position: 'UTILITY',    cohort: 'YEAR_3', available: true  },
  { id: 'S08', name: 'Harish Patel', position: 'FORWARD',    cohort: 'YEAR_2', available: false },
  { id: 'S09', name: 'Imani Joseph', position: 'GOALKEEPER', cohort: 'YEAR_3', available: true  }
];

// Fast lookup by player ID
var ROSTER_MAP = {};
for (var i = 0; i < ROSTER.length; i++) {
  ROSTER_MAP[ROSTER[i].id] = ROSTER[i];
}

// Built-in baseline selection (S01 through S07)
var DEFAULT_SELECTION = ['S01', 'S02', 'S03', 'S04', 'S05', 'S06', 'S07'];


// ── Roster rendering ──────────────────────────────────────────────────────────

// Build one checkbox row per player and append to #roster.
// Called once at page load. ROSTER array is the single source of truth.
function buildRosterRows() {
  var container = document.getElementById('roster');

  for (var i = 0; i < ROSTER.length; i++) {
    var player = ROSTER[i];

    // Outer label makes the whole row clickable
    var row = document.createElement('label');
    row.className = 'roster-row' + (player.available ? '' : ' unavailable');
    row.htmlFor = 'chk-' + player.id;

    // Checkbox
    var cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.id   = 'chk-' + player.id;
    cb.value = player.id;
    cb.addEventListener('change', onCheckboxChange);

    // Player detail span
    var info = document.createElement('span');
    info.className = 'player-info';

    var idSpan = document.createElement('span');
    idSpan.className = 'player-id';
    idSpan.textContent = player.id;

    var nameSpan = document.createElement('span');
    nameSpan.className = 'player-name';
    nameSpan.textContent = player.name;

    var posSpan = document.createElement('span');
    posSpan.className = 'player-pos';
    posSpan.textContent = player.position;

    var cohortSpan = document.createElement('span');
    cohortSpan.className = 'player-cohort';
    cohortSpan.textContent = player.cohort;

    info.appendChild(idSpan);
    info.appendChild(nameSpan);
    info.appendChild(posSpan);
    info.appendChild(cohortSpan);

    // Unavailability badge (does NOT disable the checkbox)
    if (!player.available) {
      var badge = document.createElement('span');
      badge.className = 'badge-unavail';
      badge.textContent = 'UNAVAILABLE';
      info.appendChild(badge);
    }

    row.appendChild(cb);
    row.appendChild(info);
    container.appendChild(row);
  }
}


// ── Selection ─────────────────────────────────────────────────────────────────

// Returns array of selected player IDs, in DOM order (= ROSTER order).
function getSelectedIds() {
  var checkboxes = document.querySelectorAll('#roster input[type="checkbox"]:checked');
  var ids = [];
  for (var i = 0; i < checkboxes.length; i++) {
    ids.push(checkboxes[i].value);
  }
  return ids;
}


// ── Counts ────────────────────────────────────────────────────────────────────

// Computes all squad counts from the given array of selected IDs.
// UTILITY players: count toward total and cohort, NOT toward position minimums.
function computeCounts(selectedIds) {
  var total = 0, goalkeeper = 0, defender = 0, forward = 0, utility = 0;
  var year2 = 0, year3 = 0;

  for (var i = 0; i < selectedIds.length; i++) {
    var player = ROSTER_MAP[selectedIds[i]];
    if (!player) continue; // unknown id: skip (handled by reference check)

    total++;

    if (player.position === 'GOALKEEPER') goalkeeper++;
    else if (player.position === 'DEFENDER')   defender++;
    else if (player.position === 'FORWARD')    forward++;
    else if (player.position === 'UTILITY')    utility++;

    if (player.cohort === 'YEAR_2') year2++;
    else if (player.cohort === 'YEAR_3') year3++;
  }

  return { total: total, goalkeeper: goalkeeper, defender: defender,
           forward: forward, utility: utility, year2: year2, year3: year3 };
}

// Called on every checkbox change. Updates count displays and rule summary.
// Does NOT update the VALID/INVALID result (that requires the button click).
function updateCounts() {
  var ids    = getSelectedIds();
  var counts = computeCounts(ids);

  // Update count spans
  document.getElementById('cnt-total').textContent = counts.total;
  document.getElementById('cnt-gk').textContent    = counts.goalkeeper;
  document.getElementById('cnt-def').textContent   = counts.defender;
  document.getElementById('cnt-fwd').textContent   = counts.forward;
  document.getElementById('cnt-utl').textContent   = counts.utility;
  document.getElementById('cnt-y2').textContent    = counts.year2;
  document.getElementById('cnt-y3').textContent    = counts.year3;

  // Check whether any unavailable player is currently selected
  var hasUnavailable = false;
  for (var i = 0; i < ROSTER.length; i++) {
    if (!ROSTER[i].available && ids.indexOf(ROSTER[i].id) !== -1) {
      hasUnavailable = true;
      break;
    }
  }

  // Update live rule-summary indicators
  setRuleIndicator('rule-size',  counts.total === 7);
  setRuleIndicator('rule-gk',   counts.goalkeeper === 1);
  setRuleIndicator('rule-def',  counts.defender >= 2);
  setRuleIndicator('rule-fwd',  counts.forward >= 2);
  setRuleIndicator('rule-avail', !hasUnavailable);
  setRuleIndicator('rule-y2',   counts.year2 <= 4);
  setRuleIndicator('rule-y3',   counts.year3 <= 4);

  // Update selected-row highlight on roster rows
  updateRowHighlights(ids);
}

// Updates the pass/fail styling of one rule row in the rule summary panel.
function setRuleIndicator(ruleId, passing) {
  var el   = document.getElementById(ruleId);
  var icon = el.querySelector('.rule-icon');
  el.className = passing ? 'rule-pass' : 'rule-fail';
  icon.textContent = passing ? '\u2713' : '\u2717'; // ✓ or ✗
}

// Adds/removes the 'selected' CSS class on roster rows so the UI stays in sync.
function updateRowHighlights(selectedIds) {
  var rows = document.querySelectorAll('.roster-row');
  for (var i = 0; i < rows.length; i++) {
    var cb = rows[i].querySelector('input[type="checkbox"]');
    if (cb) {
      if (cb.checked) {
        rows[i].classList.add('selected');
      } else {
        rows[i].classList.remove('selected');
      }
    }
  }
}

// Checkbox change handler — updates counts immediately (live).
function onCheckboxChange() {
  updateCounts();
}


// ── Reference validation ──────────────────────────────────────────────────────

// Pre-check run before the 7 squad rules.
// Returns an error string if any ID is unknown or duplicated; otherwise null.
function checkReferences(selectedIds) {
  var seen = {};
  for (var i = 0; i < selectedIds.length; i++) {
    var id = selectedIds[i];
    if (!ROSTER_MAP[id]) {
      return 'INVALID_SELECTION_REFERENCE'; // unknown player ID
    }
    if (seen[id]) {
      return 'INVALID_SELECTION_REFERENCE'; // duplicate ID
    }
    seen[id] = true;
  }
  return null; // all IDs valid and distinct
}


// ── Violation collection ──────────────────────────────────────────────────────

// Evaluates all 7 squad rules independently and returns the ordered violations.
// IMPORTANT: there is NO early exit between rules. All 7 are always checked.
function collectViolations(selectedIds, counts) {
  var violations = [];

  // Rule 1 — Squad must have exactly 7 distinct selected players
  if (counts.total !== 7) {
    violations.push('SQUAD_SIZE_MUST_BE_7');
  }

  // Rule 2 — Squad must have exactly 1 goalkeeper
  if (counts.goalkeeper !== 1) {
    violations.push('GOALKEEPER_COUNT_MUST_BE_1');
  }

  // Rule 3 — At least 2 defenders (UTILITY does not count toward this)
  if (counts.defender < 2) {
    violations.push('MINIMUM_DEFENDERS_NOT_MET');
  }

  // Rule 4 — At least 2 forwards (UTILITY does not count toward this)
  if (counts.forward < 2) {
    violations.push('MINIMUM_FORWARDS_NOT_MET');
  }

  // Rule 5 — No selected player may be unavailable.
  // Iterate ROSTER (not selectedIds) to guarantee violations appear in roster order.
  for (var i = 0; i < ROSTER.length; i++) {
    var player = ROSTER[i];
    if (!player.available && selectedIds.indexOf(player.id) !== -1) {
      violations.push('PLAYER_UNAVAILABLE: ' + player.id);
    }
  }

  // Rule 6 — No more than 4 YEAR_2 players (UTILITY counts toward cohort total)
  if (counts.year2 > 4) {
    violations.push('COHORT_LIMIT_EXCEEDED: YEAR_2 has ' + counts.year2 + ', maximum 4');
  }

  // Rule 7 — No more than 4 YEAR_3 players (UTILITY counts toward cohort total)
  if (counts.year3 > 4) {
    violations.push('COHORT_LIMIT_EXCEEDED: YEAR_3 has ' + counts.year3 + ', maximum 4');
  }

  return violations;
}


// ── Validation orchestration ──────────────────────────────────────────────────

// Runs when the Validate Squad button is clicked, and also when reset is called.
function validateAndDisplay() {
  var ids = getSelectedIds();

  // Pre-check: validate selection references before applying squad rules
  var refError = checkReferences(ids);
  if (refError) {
    displayResult([refError]);
    return;
  }

  // Compute counts, then evaluate all 7 rules
  var counts     = computeCounts(ids);
  var violations = collectViolations(ids, counts);

  displayResult(violations);
}


// ── Result display ────────────────────────────────────────────────────────────

// Clears and rebuilds the #result section from the current violations array.
function displayResult(violations) {
  var section = document.getElementById('result');

  if (violations.length === 0) {
    // VALID — no violations
    section.innerHTML = '<p class="result-valid">\u2713 VALID</p>';
  } else {
    // INVALID — list all violations in order
    var items = '';
    for (var i = 0; i < violations.length; i++) {
      items += '<li>' + violations[i] + '</li>';
    }
    section.innerHTML =
      '<p class="result-invalid">\u2717 INVALID</p>' +
      '<ul class="violation-list">' + items + '</ul>';
  }
}


// ── Reset ─────────────────────────────────────────────────────────────────────

// Restores the application to the built-in baseline state (S01–S07 selected).
// Called by both the Reset button and the Load Sample button.
function resetToDefault() {
  // Step 1: uncheck every checkbox
  var allCheckboxes = document.querySelectorAll('#roster input[type="checkbox"]');
  for (var i = 0; i < allCheckboxes.length; i++) {
    allCheckboxes[i].checked = false;
  }

  // Step 2: check the default selection (S01–S07)
  for (var j = 0; j < DEFAULT_SELECTION.length; j++) {
    var cb = document.getElementById('chk-' + DEFAULT_SELECTION[j]);
    if (cb) cb.checked = true;
  }

  // Step 3: update live counts and rule summary
  updateCounts();

  // Step 4: run validation immediately — result will be VALID
  validateAndDisplay();
}


// ── Initialisation ────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function () {
  // Render the roster rows from the ROSTER constant
  buildRosterRows();

  // Wire up buttons
  document.getElementById('btn-validate').addEventListener('click', validateAndDisplay);
  document.getElementById('btn-reset').addEventListener('click', resetToDefault);
  document.getElementById('btn-sample').addEventListener('click', resetToDefault);

  // Set initial state: default selection, counts, and VALID result
  resetToDefault();
});
