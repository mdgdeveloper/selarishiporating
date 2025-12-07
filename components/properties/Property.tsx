import { convertToMoney } from "@/lib/utils";
import { Dot } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import LeadModal from "../LeadModal";

type Props = {
  price: string;
  city: string;
  title: string;
  beds: string;
  baths: string;
  meters: string;
  image: string;
}
const Property = (props: Props) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handlePropertyClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <div
        className="border-3 border-gray-700 bg-white cursor-pointer transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-lg group"
        onClick={handlePropertyClick}
      >
        <div className="relative border-b-3 border-gray-700 overflow-hidden">
          <Image
            src={props.image}
            alt="Property Image"
            width={500}
            height={250}
            className="w-full h-50 object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
          />
          <div className="absolute top-3 left-3 bg-green-700 uppercase text-white px-3 py-1 text-sm font-semibold">En Venta</div>
        </div>
        <div className="p-5">
          <div className="mb-1 bg-gray-500 text-white inline-block px-2 py-1 text-sm font-medium">{props.city}</div>
          <div className="font-bold text-orange-400 text-3xl tracking-tight">{convertToMoney(Number(props.price))}</div>
          <div className="font-bold text-xl tracking-tight">{props.title}</div>
          <div className="mt-3 border-b-2 text-gray-300"></div>
          <div className="flex items-center gap-6 mt-3 text-gray-600 font-medium text-sm">
            <div>{props.beds} Habs</div>
            <Dot size={28} />
            <div>{props.baths} Baños</div>
            <Dot size={28} />
            <div>{props.meters} m²</div>
          </div>
        </div>
      </div>

      <LeadModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  )
}
export default Property