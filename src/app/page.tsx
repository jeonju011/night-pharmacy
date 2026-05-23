import { HomeClient } from "@/components/HomeClient";
import dataset from "@/data/pharmacies.json";
import type { PharmacyDataset } from "@/lib/types";

export default function Home() {
  const data = dataset as PharmacyDataset;

  return <HomeClient data={data} />;
}
