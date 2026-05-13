import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { apiRequest } from "@/lib/api";
import { getUser } from "@/lib/auth";
import { ArrowLeft, Send, Globe } from "lucide-react";
import { toast } from "sonner";

type Message = {
  id: string;
  senderId: string;
  text: string;
};

export const Route = createFileRoute("/_authenticated/messages/$id")({
  component: Chat,
});

function Chat() {
  const { id } = Route.useParams();
  const user = getUser();
  const [msgs, setMsgs] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    apiRequest<{ messages: Message[] }>(`/messages/conversations/${id}`)
      .then((data) => setMsgs(data.messages))
      .catch((error) => toast.error(error instanceof Error ? error.message : "Impossible de charger les messages"));
  }, [id]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs]);

  const send = async () => {
    if (!text.trim()) return;
    try {
      const message = await apiRequest<Message>(`/messages/conversations/${id}`, {
        method: "POST",
        body: JSON.stringify({ text }),
      });
      setMsgs((current) => [...current, message]);
      setText("");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Impossible d'envoyer le message");
    }
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-7rem)] max-w-3xl flex-col overflow-hidden rounded-2xl border bg-card shadow-card">
      <div className="flex items-center gap-3 border-b p-4">
        <Link to="/messages" className="rounded-lg p-1.5 hover:bg-accent">
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary-soft text-lg">
          ?
        </div>
        <div>
          <p className="font-semibold">Conversation</p>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {msgs.map((m) => (
          <div key={m.id} className={`flex flex-col ${m.senderId === user.id ? "items-end" : "items-start"}`}>
            <div className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm ${
              m.senderId === user.id ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
            }`}>
              {m.text}
            </div>
            <div className="mt-1 flex items-center gap-2 px-2">
              {m.senderId !== user.id && (
                <button
                  onClick={() => toast.info("Traduction : « " + m.text + " »")}
                  className="flex items-center gap-1 text-xs text-primary hover:underline"
                >
                  <Globe className="h-3 w-3" /> Traduire
                </button>
              )}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <div className="flex items-center gap-2 border-t p-3">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Écrire un message..."
          className="flex-1 rounded-full border bg-background px-4 py-2 text-sm outline-none focus:border-primary"
        />
        <button onClick={send} className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground hover:opacity-90">
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
