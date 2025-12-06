// Type Defis 

// InputData

export type InputData = {
  annualIncome: number;
  monthlyExpenses: number;
  currentSavings: number;
  maritalStatsus: "single" | "married";
  dependents: number;
};


export type ResultData = {
  maxAffordablePropertyPrice: number;
  savingsNeeded: number;
  monthlyMortgagePayment: number;
  debtRatio: number;
  financialRiskLevel: "Low" | "Moderate" | "High";
}