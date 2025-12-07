"use client";
import { useEffect } from "react";
import { ExternalLink, X, Zap, Shield, Clock, Award } from "lucide-react";
import { Button } from "./ui/button";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const LeadModal = ({ isOpen, onClose }: Props) => {
  useEffect(() => {
    if (isOpen) {
      // Block scroll
      document.body.style.overflow = 'hidden';
    } else {
      // Restore scroll
      document.body.style.overflow = 'unset';
    }

    // Cleanup function to restore scroll when component unmounts
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleRedirect = () => {
    window.open('https://selaris.es/hipoteca', '_blank');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white border-3 border-gray-800 w-full max-w-lg">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b-3 border-gray-800 bg-teal-600">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-white uppercase">Encuentra tu hipoteca ideal</h2>
            <p className="text-teal-100 text-sm">selaris.es/hipoteca</p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:text-teal-200 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="text-center mb-6">
            <div className="text-4xl mb-4">🏡</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">¿Te interesa una hipoteca?</h3>
            <p className="text-gray-600 text-sm leading-tight">
              Nuestros expertos en hipotecas te ayudarán a conseguir la mejor financiación
              para hacer realidad tu sueño de tener casa propia.
            </p>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="flex items-center gap-2 text-sm">
              <Zap className="text-teal-600" size={20} />
              <span className="text-gray-700">Proceso rápido</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Shield className="text-teal-600" size={20} />
              <span className="text-gray-700">100% seguro</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Clock className="text-teal-600" size={20} />
              <span className="text-gray-700">Ahorra tiempo</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Award className="text-teal-600" size={20} />
              <span className="text-gray-700">Mejores condiciones</span>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gray-50 p-4 rounded-lg border-2 border-teal-100 mb-6">
            <h4 className="font-bold text-teal-600 mb-2">✨ ¡Oferta especial!</h4>
            <p className="text-sm text-gray-700 mb-3">
              Consulta con nuestros expertos. Descubre cuánto puedes permitirte
              y encuentra las mejores condiciones del mercado.
            </p>
          </div>

          <Button
            onClick={handleRedirect}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-none uppercase font-semibold py-4 flex items-center justify-center gap-2 cursor-pointer"
          >
            <ExternalLink size={20} />
            Solicitar consulta
          </Button>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t-2 border-gray-200 text-center">
          <p className="text-xs text-gray-500">
            Selaris - Expertos en soluciones hipotecarias personalizadas
          </p>
        </div>
      </div>
    </div>
  );
};

export default LeadModal;