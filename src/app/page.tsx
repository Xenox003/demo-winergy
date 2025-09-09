import Topbar from "@/app/components/Topbar";
import CompanyCard, {CompanyCardProps} from "@/app/components/CompanyCard";

const companies : CompanyCardProps[] = [
  {
    name: "EnergyProd GmbH",
    description: "Wir sind die EnergyProd GmbH! Unsere große Solaranlage produziert mehr Energie als wir nutzen können",
    imageUrl: "/company-1.png",
    tags: ["renewable", "electricity", "solar"],
    energyAmountKilowattHours: 1000
  },
  {
    name: "WaterForward",
    description: "Wir sind WaterForward!",
    imageUrl: "/company-2.png",
    tags: ["renewable", "electricity", "water"],
    energyAmountKilowattHours: 9234
  },
  {
    name: "SolAqua",
    description: "SolAqua produziert große Mengen an Wärmeenergie durch Solartechnologie.",
    imageUrl: "/company-3.png",
    tags: ["renewable", "water", "heat", "solar"],
    energyAmountKilowattHours: 15392
  }
]

export default function Home() {
  return <>
    <Topbar/>
    <div className={"overflow-auto"}>
      {companies.map((c) => <CompanyCard key={c.name} {...c}/>)}
    </div>
  </>;
}