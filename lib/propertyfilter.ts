import data from "@/data/data.json";

const properties = data;
// 1. Define the type
export type Property = {
  id: string;
  title: string;
  image: string;
  price: string;
  city: string;
  beds: string;
  baths: string;
  meters: string;
};

// 2. Properties array (shortened for example — insert your full list here)


// 3. Function to filter properties by price
export function getPropertiesByBudget(maxPrice: number): Property[] {
  return properties
    .filter((p) => Number(p.price) <= maxPrice)
    .sort((a, b) => Number(b.price) - Number(a.price));
}
