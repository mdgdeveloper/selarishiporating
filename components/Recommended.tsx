import { House } from "lucide-react"
import Property from "./properties/Property"
import { getPropertiesByBudget } from "@/lib/propertyfilter";

type Props = {
  maxPrice: number;
}

const Recommended = ({ maxPrice = 1000000 }: Props) => {

  const recommendedProperties = getPropertiesByBudget(maxPrice);

  return (
    <div className="mt-12">
      <div className="flex items-center gap-2">
        <House size={25} />
        <div className="text-2xl uppercase font-semibold">Propiedades recomendadas</div>
      </div>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {recommendedProperties.slice(0, 4).map((property, index) => (
          <Property key={index} {...property} />
        ))}

      </div>
    </div>
  )
}
export default Recommended