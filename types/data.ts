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
  maxLoanAmount: number;
  requiredDownPayment: number;
  closingCosts: number;
  totalCashNeeded: number;
  savingsNeeded: number;
  monthlyMortgagePayment: number;
  currentDebtRatio: number;
  debtToIncomeRatio: number;
  currentSavings: number;
  canAffordThisPrice: boolean;
  cashLeftAfterPurchase: number;
  remainingEmergencyFund: number;
  maxAffordablePriceWithCurrentSavings: number;
  financialRiskLevel: "Low" | "Moderate" | "High";
}