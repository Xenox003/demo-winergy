"use client";

import {FormEvent, useState} from "react";
import Topbar from "@/components/Topbar";
import Button from "@/components/common/button";
import {CirclePlusIcon, HashIcon, UploadIcon} from "lucide-react";

const allTags = [
  "renewable",
  "electricity",
  "solar",
  "water",
  "gas",
  "oil",
  "wind",
  "heat",
] as const;

type FormData = {
  name: string;
  description: string;
  energyAmountKilowattHours: number | "";
  tags: string[];
};

export default function Page() {
  const [data, setData] = useState<FormData>({
    name: "",
    description: "",
    energyAmountKilowattHours: "",
    tags: [],
  });
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    // rudimentary validation
    if (!data.name || !data.description || !data.energyAmountKilowattHours) {
      alert("Bitte füllen Sie alle Pflichtfelder aus.");
      return;
    }
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
    console.log("Offer submitted", data);
    alert("Angebot gesendet! Vielen Dank.");
    setData({ name: "", description: "", energyAmountKilowattHours: "", tags: [] });
  }

  function toggleTag(tag: string) {
    setData((prev) => {
      const exists = prev.tags.includes(tag);
      return { ...prev, tags: exists ? prev.tags.filter(t => t !== tag) : [...prev.tags, tag] };
    });
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Topbar />
      <form onSubmit={onSubmit} className="p-4 space-y-4 overflow-auto">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <CirclePlusIcon className="h-5 w-5" />
          Energie anbieten
        </h2>

        <div className="space-y-1">
          <label className="text-sm text-foreground/80">Name des Anbieters *</label>
          <input
            className="w-full border border-background-border rounded-xl px-3 py-2 bg-transparent"
            value={data.name}
            onChange={(e) => setData({ ...data, name: e.target.value })}
            placeholder="z. B. EnergyProd GmbH"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm text-foreground/80">Beschreibung *</label>
          <textarea
            className="w-full border border-background-border rounded-xl px-3 py-2 bg-transparent min-h-28"
            value={data.description}
            onChange={(e) => setData({ ...data, description: e.target.value })}
            placeholder="Beschreiben Sie Ihr Angebot"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-sm text-foreground/80">Energiemenge (kWh) *</label>
            <input
              type="number"
              className="w-full border border-background-border rounded-xl px-3 py-2 bg-transparent"
              value={data.energyAmountKilowattHours}
              onChange={(e) =>
                setData({ ...data, energyAmountKilowattHours: e.target.value === "" ? "" : Number(e.target.value) })
              }
              placeholder="z. B. 1000"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-foreground/80">
                Bild
            </label>
            <div className="border border-dashed border-background-border rounded-xl p-3 gap-2 flex items-center justify-center text-foreground/60 text-sm">
                <UploadIcon className={"h-4 w-4"}/>
                <span>Bild auswählen</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-foreground/80 flex items-center gap-2">
            <HashIcon className="h-4 w-4" /> Tags
          </label>
          <div className="flex flex-wrap gap-2">
            {allTags.map((t) => {
              const active = data.tags.includes(t);
              return (
                <button
                  type="button"
                  key={t}
                  onClick={() => toggleTag(t)}
                  className={`px-3 py-1 rounded-full border text-sm ${
                    active ? "bg-primary text-white border-primary" : "border-background-border"
                  }`}
                >
                  #{t}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-2">
          <Button type="submit" className="w-full py-3 rounded-xl">
            {submitted ? "Gesendet" : "Angebot erstellen"}
          </Button>
        </div>
      </form>
    </div>
  );
}