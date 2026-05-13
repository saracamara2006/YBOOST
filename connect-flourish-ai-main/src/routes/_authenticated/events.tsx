import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { type EventItem } from "@/lib/mockData";
import { EventCard } from "@/components/EventCard";
import { useEvents, useJoined, addEvent } from "@/lib/eventsStore";
import { Plus, X } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/events")({
  component: Events,
});

const cats: ("Tous" | EventItem["category"])[] = ["Tous", "Culturel", "Sportif", "Académique", "Social"];
const realCats: EventItem["category"][] = ["Culturel", "Sportif", "Académique", "Social"];
const emojiMap: Record<EventItem["category"], string> = {
  Culturel: "🎨", Sportif: "⚽", Académique: "📚", Social: "🎉",
};

function Events() {
  const allEvents = useEvents();
  const joined = useJoined();
  const [cat, setCat] = useState<(typeof cats)[number]>("Tous");
  const [open, setOpen] = useState(false);

  const list = cat === "Tous" ? allEvents : allEvents.filter((e) => e.category === cat);
  const mine = allEvents.filter((e) => joined.includes(e.id));

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Événements recommandés</h1>
          <p className="mt-1 text-muted-foreground">Rencontres, sport, culture — il y en a pour tous.</p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
        >
          <Plus className="h-4 w-4" /> Créer un événement
        </button>
      </div>

      {mine.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-semibold">Mes événements</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mine.map((e) => <EventCard key={e.id} e={e} />)}
          </div>
        </section>
      )}

      <div className="flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              cat === c ? "bg-primary text-primary-foreground" : "bg-card border text-muted-foreground hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {list.map((e) => <EventCard key={e.id} e={e} />)}
      </div>

      {open && <CreateEventModal onClose={() => setOpen(false)} />}
    </div>
  );
}

function CreateEventModal({ onClose }: { onClose: () => void }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState<EventItem["category"]>("Social");
  const [emoji, setEmoji] = useState("🎉");

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!title.trim() || !date.trim() || !location.trim()) {
      toast.error("Tous les champs sont requis");
      return;
    }
    addEvent({
      id: "u" + Date.now(),
      title: title.trim(),
      date: date.trim(),
      location: location.trim(),
      category,
      participants: 1,
      emoji,
    });
    toast.success("Événement créé !");
    onClose();
  };

  const cls = "w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:border-primary";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fade-in">
      <form onSubmit={submit} className="w-full max-w-md rounded-2xl bg-card p-6 shadow-soft">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">Nouvel événement</h2>
          <button type="button" onClick={onClose} className="rounded-lg p-1 hover:bg-accent"><X className="h-4 w-4" /></button>
        </div>
        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-sm font-medium">Titre</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} className={cls} placeholder="Soirée internationale" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Date</label>
            <input value={date} onChange={(e) => setDate(e.target.value)} className={cls} placeholder="15 mai 2026" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Lieu</label>
            <input value={location} onChange={(e) => setLocation(e.target.value)} className={cls} placeholder="Campus Sorbonne" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-sm font-medium">Catégorie</label>
              <select value={category} onChange={(e) => { const c = e.target.value as EventItem["category"]; setCategory(c); setEmoji(emojiMap[c]); }} className={cls}>
                {realCats.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Emoji</label>
              <input value={emoji} onChange={(e) => setEmoji(e.target.value)} className={cls} maxLength={2} />
            </div>
          </div>
        </div>
        <div className="mt-5 flex gap-2">
          <button type="button" onClick={onClose} className="flex-1 rounded-lg border py-2 text-sm font-medium hover:bg-accent">Annuler</button>
          <button type="submit" className="flex-1 rounded-lg bg-primary py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">Créer</button>
        </div>
      </form>
    </div>
  );
}
