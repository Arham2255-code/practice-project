export type CalcResult = { label: string; value: string }[];

/**
 * THE CLIENT'S FORMULA GOES HERE.
 * `values` holds what the visitor typed, keyed by the field ids in src/data/calculator.ts.
 * Return the rows to show under the form, or null while the inputs are incomplete.
 * It is intentionally not implemented: the calculation, and the units it works in, must be
 * specified (and checked) by the client.
 */
export function calculate(values: Record<string, string>): CalcResult | null {
  void values;
  return null;
}
