/**
 * The numbers behind the project figures, copied from each project's own records.
 */

/** Medium stage, seed 10000: 50 test episodes per checkpoint, in percent. */
export const checkpoints = [
  { steps: 0, success: 64, collision: 36 },
  { steps: 50, success: 64, collision: 8 },
  { steps: 100, success: 82, collision: 14 },
  { steps: 150, success: 78, collision: 22 },
  { steps: 200, success: 70, collision: 18 },
  { steps: 250, success: 82, collision: 10 },
  { steps: 300, success: 90, collision: 10 },
  { steps: 350, success: 88, collision: 10 },
  { steps: 400, success: 82, collision: 16 },
  { steps: 450, success: 78, collision: 20 },
  { steps: 500, success: 46, collision: 42 },
]
export const SELECTED = 300

/** The constructed evaluation run: questions with known answers. */
export const coverage = { answered: 1, refused: 22 }

/**
 * UniForm's training tokens: 138,479 outside any field, 8,811 in field names and 7,756 in
 * values. The figure draws 200 marks in those proportions.
 */
export const tokens = { none: 179, name: 11, value: 10 }
