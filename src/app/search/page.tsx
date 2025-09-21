"use client";

import {useMemo, useState} from "react";
import Topbar from "@/components/Topbar";
import CompanyCard, {CompanyCardProps} from "@/components/CompanyCard";
import {SearchIcon, XIcon} from "lucide-react";

const companies: CompanyCardProps[] = [
  {
    name: "EnergyProd GmbH",
    description:
      "Wir sind die EnergyProd GmbH! Unsere große Solaranlage produziert mehr Energie als wir nutzen können",
    imageUrl: "/company-1.png",
    tags: ["renewable", "electricity", "solar"],
    energyAmountKilowattHours: 1000,
  },
  {
    name: "WaterForward",
    description: "Wir sind WaterForward!",
    imageUrl: "/company-2.png",
    tags: ["renewable", "electricity", "water"],
    energyAmountKilowattHours: 9234,
  },
  {
    name: "SolAqua",
    description:
      "SolAqua produziert große Mengen an Wärmeenergie durch Solartechnologie.",
    imageUrl: "/company-3.png",
    tags: ["renewable", "water", "heat", "solar"],
    energyAmountKilowattHours: 15392,
  },
];

export default function Page() {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return companies;
    return companies.filter((c) => {
      const inName = c.name.toLowerCase().includes(query);
      const inDesc = c.description.toLowerCase().includes(query);
      const inTags = c.tags.some((t) => t.toLowerCase().includes(query));
      return inName || inDesc || inTags;
    });
  }, [q]);

  return (
    <div className="min-h-screen flex flex-col">
      <Topbar />

      <div className="p-4 border-b border-background-border sticky top-0 bg-background z-10">
        <div className="flex items-center gap-2 rounded-xl border border-background-border px-3 py-2">
          <SearchIcon className="h-4 w-4 text-foreground/60" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Suchen nach Namen, Beschreibung oder #Tags"
            className="flex-1 bg-transparent outline-none"
          />
          {q && (
            <button
              aria-label="Eingabe löschen"
              onClick={() => setQ("")}
              className="text-foreground/60 hover:text-foreground"
            >
              <XIcon className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="text-xs text-foreground/60 mt-1">
          {filtered.length} Ergebnis{filtered.length === 1 ? "" : "se"}
        </div>
      </div>

      <div className="overflow-auto p-1">
        {filtered.map((c) => (
          <CompanyCard key={c.name} {...c} row />
        ))}
        {filtered.length === 0 && (
          <div className="p-8 text-center text-foreground/60">
            Keine Ergebnisse gefunden.
          </div>
        )}
      </div>
    </div>
  );
}