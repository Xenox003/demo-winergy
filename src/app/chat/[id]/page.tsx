import Image from "next/image";
import Link from "next/link";
import Topbar from "@/components/Topbar";
import { ChevronLeftIcon } from "lucide-react";

// Reuse the same mock conversations as on the chat list page for display purposes
const conversations = [
  {
    id: "1",
    name: "EnergyProd GmbH",
    imageUrl: "/company-1.png",
  },
  {
    id: "2",
    name: "WaterForward",
    imageUrl: "/company-2.png",
  },
  {
    id: "3",
    name: "SolAqua",
    imageUrl: "/company-3.png",
  },
];

export default async function Page({ params } : { params: Promise<{ id: string }>}) {
    const { id } = await params

  const convo = conversations.find((c) => c.id === id);

  return (
    <div className="min-h-screen flex flex-col">
      <Topbar />

      {/* Header with back and partner info */}
      <div className="px-4 py-3 border-b border-background-border flex items-center gap-3 sticky top-0 bg-background z-10">
        <Link href="/chat" aria-label="Zurück" className="text-foreground/70 hover:text-foreground">
          <ChevronLeftIcon className="h-5 w-5" />
        </Link>
        <Image
          src={convo?.imageUrl ?? "/company-1.png"}
          alt={convo?.name ?? "Unterhaltung"}
          width={36}
          height={36}
          className="h-9 w-9 rounded-full object-cover"
        />
        <div className="min-w-0">
          <div className="font-semibold text-sm truncate">{convo?.name ?? `Unterhaltung ${id}`}</div>
          <div className="text-[11px] text-foreground/60">Demo-Chat</div>
        </div>
      </div>

      {/* Placeholder messages */}
      <div className="flex-1 overflow-auto p-4 space-y-3">
        <div className="flex justify-start">
          <div className="bg-secondary text-secondary-foreground px-3 py-2 rounded-2xl rounded-bl-sm text-sm shadow-sm">
            Willkommen im Chat!
          </div>
        </div>
        <div className="flex justify-end">
          <div className="bg-primary text-white px-3 py-2 rounded-2xl rounded-br-sm text-sm shadow-sm">
            Dies ist eine Demo-Unterhaltung.
          </div>
        </div>
      </div>

      {/* Input bar placeholder */}
      <div className="p-3 border-t border-background-border sticky bottom-16 bg-background text-xs text-foreground/60">
        Eingabefeld (Demo)
      </div>
    </div>
  );
}
