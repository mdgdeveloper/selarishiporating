import MortgageForm from "@/components/MortgageForm";

export default function Home() {
  return (
    <main className="p-4 md:p-10 w-full md:w-10/12 mx-auto flex flex-col gap-6 md:gap-10">
      <div className="w-full md:w-6/12">
        <h1 className="uppercase text-3xl md:text-6xl">HipoRating by <span className="text-teal-600">Selaris</span></h1>
        <h2 className="mt-2 md:mt-3 text-lg md:text-2xl font-base text-gray-600 tracking-tight">Valora tus opciones hipotecarias y encuentra la mejor opción en tu zona.</h2>
      </div>
      <div>
        <div className="w-full border-2 border-gray-700"></div>
      </div>
      <MortgageForm />
    </main>
  );
}
