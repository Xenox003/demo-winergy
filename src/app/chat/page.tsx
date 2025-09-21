"use client";

import Image from "next/image";
import Topbar from "@/components/Topbar";
import {SearchIcon, ChevronRightIcon} from "lucide-react";
import {useMemo, useState} from "react";
import Link from "next/link";

// Conversation list (mock data)

type Conversation = {
  id: string;
  name: string;
  imageUrl: string;
  lastMessage: string;
  ts: number; // timestamp of last message
  unread?: number;
};

const conversations: Conversation[] = [
  {
    id: "1",
    name: "EnergyProd GmbH",
    imageUrl: "/company-1.png",
    lastMessage: "Danke für Ihre Anfrage – wir melden uns heute noch.",
    ts: Date.now() - 1000 * 60 * 15,
    unread: 2,
  },
  {
    id: "2",
    name: "WaterForward",
    imageUrl: "/company-2.png",
    lastMessage: "Können wir die Lieferung auf nächste Woche verschieben?",
    ts: Date.now() - 1000 * 60 * 60 * 3,
  },
  {
    id: "3",
    name: "SolAqua",
    imageUrl: "/company-3.png",
    lastMessage: "Die Wärmemenge ist verfügbar – Details im Anhang.",
    ts: Date.now() - 1000 * 60 * 60 * 24 * 2,
  },
];

function formatTime(ts: number) {
  const d = new Date(ts);
  const now = new Date();
  const isToday = d.toDateString() === now.toDateString();
  if (isToday) return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  return d.toLocaleDateString([], { day: "2-digit", month: "2-digit" });
}

export default function Page() {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return conversations;
    return conversations.filter((c) => c.name.toLowerCase().includes(query) || c.lastMessage.toLowerCase().includes(query));
  }, [q]);

  return (
    <div className="min-h-screen flex flex-col">
      <Topbar />

      {/* Search bar like Instagram DM */}
      <div className="p-4 border-b border-background-border sticky top-0 bg-background z-10">
        <div className="flex items-center gap-2 rounded-xl border border-background-border px-3 py-2">
          <SearchIcon className="h-4 w-4 text-foreground/60" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Unterhaltungen durchsuchen"
            className="flex-1 bg-transparent outline-none"
          />
        </div>
      </div>

      {/* Conversation list */}
      <div className="flex-1 overflow-auto">
        {filtered.map((c) => (
          <Link key={c.id} href={`/chat/${c.id}`} className="w-full block px-4 py-3 border-b border-background-border">
            <div className="flex items-center gap-3 hover:bg-accent/30 -mx-4 px-4 py-0.5">
              <Image src={c.imageUrl} alt={c.name} width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm truncate pr-2">{c.name}</span>
                  <span className="text-[11px] text-foreground/60 whitespace-nowrap">{formatTime(c.ts)}</span>
                </div>
                <div className="text-xs text-foreground/70 truncate pr-8">{c.lastMessage}</div>
              </div>
              <div className="ml-2 shrink-0 flex items-center gap-2">
                {c.unread ? (
                  <span className="min-w-5 h-5 px-1 rounded-full bg-primary text-white text-[10px] flex items-center justify-center">
                    {c.unread}
                  </span>
                ) : null}
                <ChevronRightIcon className="h-4 w-4 text-foreground/40" />
              </div>
            </div>
          </Link>
        ))}

        {filtered.length === 0 && (
          <div className="p-8 text-center text-foreground/60">Keine Unterhaltungen gefunden.</div>
        )}
      </div>
    </div>
  );
}