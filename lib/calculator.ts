import { InputData, ResultData } from "@/types/data";

// Es mejor pasar la tasa de interés como argumento, pero si debe ser constante, usa una actual.
const DEFAULT_INTEREST_RATE = 0.055; // 5.5% (Más realista hoy en día)
const LOAN_TERM_YEARS = 30;
const DOWN_PAYMENT_PERCENTAGE = 0.20;
const CLOSING_COSTS_PERCENTAGE = 0.03; // Impuestos y notaría (en España suele ser 10%, en USA 3-5%)

export function calculateResults(data: InputData): ResultData {
  // Asumimos que monthlyExpenses son DEUDAS (coche, préstamos), no comida/ocio.
  // Si monthlyExpenses incluye alquiler, el usuario debería separarlo antes de enviar los datos.
  const { annualIncome, monthlyExpenses, currentSavings, dependents } = data;

  const monthlyIncome = annualIncome / 12;

  // --- 1. Cálculo de Capacidad de Endeudamiento ---

  // Regla: La cuota hipotecaria no debería superar el 28% del ingreso bruto (Front-end)
  const maxFrontEndPayment = monthlyIncome * 0.28;

  // Regla: Deudas totales (Hipoteca + Otros gastos) no deben superar el 36-43% (Back-end)
  // Usaremos 36% para ser conservadores.
  const maxTotalDebtPayment = monthlyIncome * 0.36;

  // La cuota máxima es el límite del 36% MENOS las deudas que ya tiene
  const maxBackEndPayment = maxTotalDebtPayment - monthlyExpenses;

  // El banco te dará el MENOR de los dos límites
  // Y restamos un poco por dependientes (estimación de coste de vida, no reducción de préstamo directa)
  // Un enfoque simple: reducir el límite de endeudamiento un 1% por hijo
  const dependentPenalty = dependents * 0.01;
  const effectiveBackEndRatio = 0.36 - dependentPenalty;

  // Recalculamos con el ajuste de dependientes
  const maxAffordableMonthlyPayment = Math.min(
    maxFrontEndPayment,
    (monthlyIncome * effectiveBackEndRatio) - monthlyExpenses
  );

  // Si tiene muchas deudas, esto podría ser negativo, lo ponemos a 0.
  const safeMaxPayment = Math.max(0, maxAffordableMonthlyPayment);

  // --- 2. Cálculo del Préstamo Máximo (Matemática Financiera) ---

  const monthlyRate = DEFAULT_INTEREST_RATE / 12;
  const totalPayments = LOAN_TERM_YEARS * 12;

  // Fórmula de Valor Presente (PV)
  // PV = PMT * (1 - (1 + r)^-n) / r
  const maxLoanAmount = safeMaxPayment * ((1 - Math.pow(1 + monthlyRate, -totalPayments)) / monthlyRate);

  // --- 3. Precio de la Casa y Ahorros ---

  // Precio Casa = Préstamo / (1 - %Entrada)
  const maxAffordablePropertyPrice = maxLoanAmount / (1 - DOWN_PAYMENT_PERCENTAGE);

  const requiredDownPayment = maxAffordablePropertyPrice * DOWN_PAYMENT_PERCENTAGE;
  const closingCosts = maxAffordablePropertyPrice * CLOSING_COSTS_PERCENTAGE;

  const totalCashNeeded = requiredDownPayment + closingCosts;
  const savingsNeeded = Math.max(0, totalCashNeeded - currentSavings);

  // --- 4. Análisis de Riesgo ---

  let riskScore = 0;

  // Ratio de endeudamiento actual (sin hipoteca)
  const currentDebtRatio = monthlyExpenses / monthlyIncome;
  if (currentDebtRatio > 0.15) riskScore += 1;
  if (currentDebtRatio > 0.30) riskScore += 3; // Muy endeudado antes de empezar

  // Fondo de emergencia (Corregido: Solo dividido por gastos, asumiendo gastos post-compra estimados)
  // Estimamos gastos post-compra como: Gastos actuales + Futura hipoteca
  const estimatedFutureExpenses = monthlyExpenses + safeMaxPayment;
  const emergencyFundMonths = currentSavings / estimatedFutureExpenses;

  if (emergencyFundMonths < 3) riskScore += 3;
  else if (emergencyFundMonths < 6) riskScore += 1;

  // Ahorros para la entrada
  const cashReadyRatio = currentSavings / totalCashNeeded;
  if (cashReadyRatio < 0.5) riskScore += 2; // Tiene menos de la mitad de lo necesario
  else if (cashReadyRatio < 1.0) riskScore += 1; // Tiene casi todo pero falta un poco

  let financialRiskLevel: "Low" | "Moderate" | "High" = "Low";
  if (riskScore >= 4) financialRiskLevel = "High";
  else if (riskScore >= 2) financialRiskLevel = "Moderate";

  return {
    maxAffordablePropertyPrice: Math.round(maxAffordablePropertyPrice),
    savingsNeeded: Math.round(savingsNeeded),
    monthlyMortgagePayment: Math.round(safeMaxPayment),
    debtRatio: Math.round(currentDebtRatio * 100) / 100,
    financialRiskLevel,
  };
}