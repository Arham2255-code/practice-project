// ---------------------------------------------------------------------------------------------
// CONTENT FOR THE CALCULATOR PAGE: supplied by the client.
// Empty lists simply hide their panel, so nothing breaks while the content is missing.
// ---------------------------------------------------------------------------------------------

export type CalcField = { id: string; label: string; placeholder?: string; hint?: string };

export const calculatorContent = {
  title: "Peptide Calculator",
  subtitle: "",
  panelTitle: "Calculator",
};

export const calculatorFields: CalcField[] = [];

export type ReferenceTable = { title: string; note?: string; columns: string[]; rows: string[][] };
export const referenceTable: ReferenceTable | null = null;

export const instructionsTitle = "Instructions";
export const instructionSteps: string[] = [];

export const conversionsTitle = "Unit Conversions";
export const unitConversions: { from: string; to: string }[] = [];
