import { convertToMoney } from "@/lib/utils";
import { ResultData } from "@/types/data"
import { CircleCheck, CircleX, ExternalLink, AlertCircle } from "lucide-react"
import { useState } from "react";
import { Button } from "./ui/button";
import LeadModal from "./LeadModal";

type Props = {
  calculation: ResultData;
  currentSavings: number;
}

const Result = ({ calculation, currentSavings }: Props) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const riskColor = () => {
    switch (calculation.financialRiskLevel) {
      case "Low":
        return "bg-green-400";
      case "Moderate":
        return "bg-yellow-400";
      case "High":
        return "bg-red-400";
      default:
        return "bg-gray-400";
    }
  }

  const riskValue = () => {
    switch (calculation.financialRiskLevel) {
      case "Low":
        return "Bajo";
      case "Moderate":
        return "Moderado";
      case "High":
        return "Alto";
    }
  }

  const affordabilityColor = calculation.canAffordThisPrice ? "text-green-600" : "text-red-600";
  const affordabilityBg = calculation.canAffordThisPrice ? "bg-green-50" : "bg-red-50";

  return (
    <div className="bg-white border-3 border-gray-800">
      {/* Risk Level Banner */}
      <div className="flex justify-end">
        <div className={`border-b-3 border-gray-800 border-l-3 text-xs md:text-sm uppercase font-semibold px-3 md:px-6 py-1 ${riskColor()}`}>
          Riesgo financiero: {riskValue()}
        </div>
      </div>

      <div className="p-3 md:p-5">
        {/* Header */}
        <div className="uppercase font-semibold text-sm md:text-md text-gray-700 mb-6">
          Informe de elegibilidad
        </div>

        {/* Main Section: Affordability Status */}
        <div className={`p-4 md:p-6 rounded-lg ${affordabilityBg} border-2 ${calculation.canAffordThisPrice ? 'border-green-300' : 'border-red-300'} mb-6`}>
          <div className="flex items-center gap-3 mb-3">
            {calculation.canAffordThisPrice ? (
              <CircleCheck size={24} className="text-green-600" />
            ) : (
              <AlertCircle size={24} className={affordabilityColor} />
            )}
            <div>
              <h3 className={`text-lg md:text-xl font-bold ${affordabilityColor}`}>
                {calculation.canAffordThisPrice ? "¡Puedes permitirte esta compra!" : "Necesitas más ahorros"}
              </h3>
              <p className="text-sm text-gray-600">
                {calculation.canAffordThisPrice
                  ? `Te quedarían ${convertToMoney(calculation.cashLeftAfterPurchase)} tras la compra`
                  : `Te faltan ${convertToMoney(Math.max(0, calculation.totalCashNeeded - currentSavings))} para completar la compra`
                }
              </p>
            </div>
          </div>
        </div>

        {/* Price Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <div className="uppercase font-semibold text-xs md:text-sm text-gray-800 mb-1">
              Máximo teórico (sin límite de ahorros)
            </div>
            <div className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
              {convertToMoney(calculation.maxAffordablePropertyPrice)}
            </div>
            <p className="text-xs text-gray-500 mt-1">Según tu capacidad de pago mensual</p>
          </div>

          <div>
            <div className="uppercase font-semibold text-xs md:text-sm text-gray-800 mb-1">
              Máximo realista (con tus ahorros)
            </div>
            <div className="text-3xl md:text-4xl font-extrabold tracking-tight text-orange-500">
              {convertToMoney(calculation.maxAffordablePriceWithCurrentSavings)}
            </div>
            <p className="text-xs text-gray-500 mt-1">Considerando tus ahorros actuales</p>
          </div>
        </div>

        {/* Cash Requirements */}
        <div className="bg-gray-50 p-4 md:p-5 rounded-lg mb-6 border border-gray-200">
          <h4 className="uppercase font-semibold text-sm text-gray-800 mb-3">Desglose de capital necesario</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Entrada (20%)</span>
              <span className="font-semibold">{convertToMoney(calculation.requiredDownPayment)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Gastos de cierre (3%)</span>
              <span className="font-semibold">{convertToMoney(calculation.closingCosts)}</span>
            </div>
            <div className="border-t border-gray-300 pt-2 flex justify-between font-bold">
              <span>Capital total necesario</span>
              <span>{convertToMoney(calculation.totalCashNeeded)}</span>
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-2 pt-2 border-t border-gray-300">
              <span>Ahorros actuales</span>
              <span>{convertToMoney(calculation.currentSavings)}</span>
            </div>
            <div className={`flex justify-between font-bold ${calculation.cashLeftAfterPurchase >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              <span>Saldo después de compra</span>
              <span>{convertToMoney(calculation.cashLeftAfterPurchase)}</span>
            </div>
          </div>
        </div>

        <div className="border-b-2 border-gray-300 mb-6"></div>

        {/* Monthly Payment & Debt Ratios */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <div className="text-xs md:text-sm text-gray-500 uppercase font-semibold mb-1">Cuota hipotecaria mensual</div>
            <div className="text-2xl md:text-3xl font-bold text-gray-900">{convertToMoney(calculation.monthlyMortgagePayment)}</div>
            <p className="text-xs text-gray-500 mt-1">/mes durante 30 años</p>
          </div>

          <div>
            <div className="text-xs md:text-sm text-gray-500 uppercase font-semibold mb-1">Ratio deudas actuales</div>
            <div className="text-2xl md:text-3xl font-bold text-gray-900">
              {new Intl.NumberFormat(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
              }).format(calculation.currentDebtRatio * 100)}%
            </div>
            <p className="text-xs text-gray-500 mt-1">Sin hipoteca nueva</p>
          </div>

          <div>
            <div className="text-xs md:text-sm text-gray-500 uppercase font-semibold mb-1">Ratio deudas totales</div>
            <div className="text-2xl md:text-3xl font-bold text-gray-900">
              {new Intl.NumberFormat(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
              }).format(calculation.debtToIncomeRatio * 100)}%
            </div>
            <p className="text-xs text-gray-500 mt-1">Incluyendo hipoteca nueva</p>
          </div>
        </div>

        {/* Loan Details */}
        <div className="bg-gray-50 p-4 md:p-5 rounded-lg mb-6 border border-gray-200">
          <h4 className="uppercase font-semibold text-sm text-gray-800 mb-2">Detalles del préstamo</h4>
          <div className="text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Cantidad prestada</span>
              <span className="font-semibold">{convertToMoney(calculation.maxLoanAmount)}</span>
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Plazo: 30 años | Interés: 5.5%</span>
            </div>
          </div>
        </div>

        {/* Lead Generation */}
        <div className="mt-6 p-4 bg-teal-50 border-2 border-teal-200 rounded-lg">
          <div className="text-center">
            <h4 className="text-lg font-bold text-teal-700 mb-2">¿Te gustan estos resultados?</h4>
            <p className="text-sm text-teal-600 mb-4">
              Nuestros expertos pueden ayudarte a conseguir estas condiciones y más
            </p>
            <Button
              onClick={handleOpenModal}
              className="bg-teal-600 hover:bg-teal-700 text-white rounded-none uppercase font-semibold py-3 px-6 flex items-center gap-2 mx-auto"
            >
              <ExternalLink size={18} />
              Solicitar asesoramiento
            </Button>
          </div>
        </div>
      </div>

      <LeadModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  )
}

export default Result