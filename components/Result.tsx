import { convertToMoney } from "@/lib/utils";
import { ResultData } from "@/types/data"
import { CircleCheck, CircleX, ExternalLink } from "lucide-react"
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

  // Calculate Risk Color (red, yellow, green)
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

  return (
    <div className="bg-white border-3 border-gray-800">
      <div className="flex justify-end">
        <div className={`border-b-3 border-gray-800 border-l-3 text-xs md:text-sm uppercase font-semibold px-3 md:px-6 py-1 ${riskColor()}`}>Riesgo financiero: {riskValue()}</div>
      </div>
      <div className="p-3 md:p-5">
        <div className="uppercase font-semibold text-sm md:text-md text-gray-700">Informe de elegibilidad</div>
        <div className="flex flex-col md:flex-row gap-3 md:gap-3 mt-4">
          <div className="flex-1">
            <div className="uppercase font-semibold text-xs md:text-sm text-gray-800">Maximo valor de hipoteca</div>
            <div className="text-3xl md:text-6xl font-extrabold tracking-tight">{convertToMoney(calculation.maxAffordablePropertyPrice)}</div>
          </div>

          <div className="flex-1">
            <div className="uppercase font-semibold text-xs md:text-sm text-gray-800">Ahorros necesarios</div>
            <div className="text-3xl md:text-6xl font-extrabold text-orange-400 tracking-tight">{convertToMoney(calculation.savingsNeeded)}</div>
            {calculation.savingsNeeded <= currentSavings ? (
              <div className="flex gap-1 items-center text-green-600 font-semibold text-sm">
                <CircleCheck size={16} />
                <div>Ahorros suficientes</div>
              </div>
            ) : (
              <div className="flex gap-1 items-center text-red-600 font-semibold text-sm">
                <CircleX size={16} />
                <div>Ahorros insuficientes</div>
              </div>
            )}
          </div>
        </div>
        <div className="border-b-2 border-gray-300 mt-6 md:mt-15"></div>
        <div className="mt-3 md:mt-5 flex flex-col md:flex-row gap-4 md:gap-12 mb-3 md:mb-5">
          <div className="flex-1">
            <div className="text-xs md:text-sm text-gray-500 uppercase font-semibold">Estimado mensual</div>
            <div className="text-xl md:text-2xl font-bold">{convertToMoney(calculation.monthlyMortgagePayment)}/mes</div>
          </div>
          <div className="flex-1">
            <div className="text-xs md:text-sm text-gray-500 uppercase font-semibold">Ratio endeudamiento</div>
            <div className="text-xl md:text-2xl font-bold">{new Intl.NumberFormat(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            }).format(calculation.debtRatio * 100)}%</div>
          </div>
        </div>

        {/* Lead Generation Button */}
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
              Solicitar asesoramiento gratuito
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