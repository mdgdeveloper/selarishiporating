import { InputData, ResultData } from "@/types/data";

const DEFAULT_INTEREST_RATE = 0.055; // 5.5%
const LOAN_TERM_YEARS = 30;
const DOWN_PAYMENT_PERCENTAGE = 0.20; // 20%
const CLOSING_COSTS_PERCENTAGE = 0.03; // 3%

export function calculateResults(data: InputData): ResultData {
  const { annualIncome, monthlyExpenses, currentSavings, dependents } = data;

  const monthlyIncome = annualIncome / 12;

  // --- 1. Cálculo de Capacidad de Endeudamiento ---

  // Front-end: Hipoteca sola no debe superar 28% del ingreso bruto
  const maxFrontEndPayment = monthlyIncome * 0.28;

  // Back-end: Deudas totales (Hipoteca + Otras) no deben superar 36%
  // Máximo de deuda total = 36% del ingreso
  const maxTotalDebtPayment = monthlyIncome * 0.36;

  // Máxima cuota hipotecaria según back-end = 36% - deudas actuales
  const maxBackEndPayment = maxTotalDebtPayment - monthlyExpenses;

  // Ajuste por dependientes: Reducimos el ratio back-end un 1% por hijo
  const dependentPenalty = dependents * 0.01;
  const adjustedBackEndRatio = Math.max(0.28, 0.36 - dependentPenalty); // Nunca menor que front-end

  const adjustedMaxBackEndPayment = (monthlyIncome * adjustedBackEndRatio) - monthlyExpenses;

  // El banco aprueba el MENOR de los dos límites (front-end vs back-end ajustado)
  const maxMonthlyPayment = Math.min(maxFrontEndPayment, adjustedMaxBackEndPayment);

  // Si las deudas actuales son demasiado altas, el resultado podría ser negativo
  const safeMaxPayment = Math.max(0, maxMonthlyPayment);

  // --- 2. Cálculo del Préstamo Máximo (Fórmula PV) ---

  const monthlyRate = DEFAULT_INTEREST_RATE / 12;
  const totalPayments = LOAN_TERM_YEARS * 12;

  // PV = PMT * ((1 - (1 + r)^-n) / r)
  const maxLoanAmount = safeMaxPayment *
    ((1 - Math.pow(1 + monthlyRate, -totalPayments)) / monthlyRate);

  // --- 3. Precio de la Casa ---

  // Precio = Préstamo / (1 - % Entrada)
  // Si necesitas 80% de financiación, el precio es: Préstamo / 0.80
  const maxAffordablePropertyPrice = maxLoanAmount / (1 - DOWN_PAYMENT_PERCENTAGE);

  const requiredDownPayment = maxAffordablePropertyPrice * DOWN_PAYMENT_PERCENTAGE;
  const closingCosts = maxAffordablePropertyPrice * CLOSING_COSTS_PERCENTAGE;

  const totalCashNeeded = requiredDownPayment + closingCosts;
  const savingsNeeded = Math.max(0, totalCashNeeded - currentSavings);

  // --- 4. Ratio de Endeudamiento ---

  // Con la hipoteca nueva, ¿cuál sería el ratio total de deudas?
  const totalMonthlyDebt = monthlyExpenses + safeMaxPayment;
  const debtToIncomeRatio = totalMonthlyDebt / monthlyIncome;

  // --- 5. Análisis de Riesgo ---

  let riskScore = 0;

  // Deudas actuales
  const currentDebtRatio = monthlyExpenses / monthlyIncome;
  if (currentDebtRatio > 0.15) riskScore += 1;
  if (currentDebtRatio > 0.30) riskScore += 3;

  // Fondo de emergencia post-compra
  const estimatedFutureExpenses = monthlyExpenses + safeMaxPayment;
  const emergencyFundMonths = currentSavings / estimatedFutureExpenses;

  if (emergencyFundMonths < 3) riskScore += 3;
  else if (emergencyFundMonths < 6) riskScore += 1;

  // Capacidad para el down payment y closing costs
  const cashReadyRatio = currentSavings / totalCashNeeded;
  if (cashReadyRatio < 0.5) riskScore += 2;
  else if (cashReadyRatio < 1.0) riskScore += 1;

  let financialRiskLevel: "Low" | "Moderate" | "High" = "Low";
  if (riskScore >= 5) financialRiskLevel = "High";
  else if (riskScore >= 3) financialRiskLevel = "Moderate";

  // Si tienes menos de lo necesario, no puedes comprar esa casa
  // Si tienes más, podrías comprar una más cara (calcula hasta dónde)
  const canAffordThisPrice = currentSavings >= totalCashNeeded;

  // Si no tienes suficiente, ¿cuál es el máximo precio que SÍ puedes pagar?
  let maxAffordablePriceWithCurrentSavings = maxAffordablePropertyPrice;
  if (!canAffordThisPrice) {
    // Si solo tienes X ahorros, ¿qué casa máxima puedes comprar?
    // Down payment disponible = currentSavings (asumiendo sin closing costs primero)
    // Pero necesitas cubrir closing costs también
    // Precio máximo: currentSavings = (Precio * 0.20) + (Precio * 0.03)
    // currentSavings = Precio * 0.23
    maxAffordablePriceWithCurrentSavings = currentSavings / 0.23;
  }

  const cashLeftAfterPurchase = currentSavings - totalCashNeeded;
  const remainingEmergencyFund = Math.max(0, cashLeftAfterPurchase);

  return {
    maxAffordablePropertyPrice: Math.round(maxAffordablePropertyPrice),
    maxAffordablePriceWithCurrentSavings: Math.round(maxAffordablePriceWithCurrentSavings),
    maxLoanAmount: Math.round(maxLoanAmount),
    requiredDownPayment: Math.round(requiredDownPayment),
    closingCosts: Math.round(closingCosts),
    totalCashNeeded: Math.round(totalCashNeeded),
    currentSavings: Math.round(currentSavings),
    canAffordThisPrice,
    cashLeftAfterPurchase: Math.round(cashLeftAfterPurchase),
    remainingEmergencyFund: Math.round(remainingEmergencyFund),
    monthlyMortgagePayment: Math.round(safeMaxPayment),
    currentDebtRatio: Math.round(currentDebtRatio * 100) / 100,
    debtToIncomeRatio: Math.round(debtToIncomeRatio * 100) / 100,
    savingsNeeded: Math.round(savingsNeeded),
    financialRiskLevel,
  };
}