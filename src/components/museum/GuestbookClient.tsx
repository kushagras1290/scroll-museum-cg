"use client";

import { useMemo, useState } from "react";

type Note = {
  name: string;
  message: string;
  time: string;
};

const initialNotes: Note[] = [
  {
    name: "Anonymous visitor",
    message: "I saw the cursor blink. I think it saw me back.",
    time: "21:04",
  },
  {
    name: "Night curator",
    message: "The database exhibit whispered three rows that were not in the schema.",
    time: "22:17",
  },
];

export default function GuestbookClient() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [error, setError] = useState("");

  const remaining = useMemo(() => 180 - message.length, [message]);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanMessage = message.trim();
    const cleanName = name.trim() || "Anonymous visitor";

    if (cleanMessage.length < 8) {
      setError("Write at least 8 characters for the archive.");
      return;
    }

    setNotes((current) => [
      {
        name: cleanName.slice(0, 48),
        message: cleanMessage.slice(0, 180),
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
      ...current,
    ]);
    setName("");
    setMessage("");
    setError("");
  };

  return (
    <div className="space-y-4">
      <form onSubmit={submit} className="museum-card rounded-lg p-5">
        <label className="block">
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-museum-gold">Name optional</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={48}
            className="mt-3 w-full rounded-md border border-white/10 bg-black/40 px-4 py-3 text-museum-ivory outline-none transition focus:border-museum-gold"
            placeholder="Anonymous visitor"
          />
        </label>
        <label className="mt-5 block">
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-museum-gold">Archive note</span>
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value.slice(0, 180))}
            rows={5}
            className="mt-3 w-full resize-none rounded-md border border-white/10 bg-black/40 px-4 py-3 text-museum-ivory outline-none transition focus:border-museum-gold"
            placeholder="Leave a note in the museum archive."
          />
        </label>
        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-sm text-museum-muted">{error || `${remaining} characters remaining`}</p>
          <button className="rounded-full bg-museum-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-black transition hover:bg-museum-ivory">
            Submit
          </button>
        </div>
      </form>

      <div className="grid gap-3">
        {notes.map((note, index) => (
          <article key={`${note.time}-${index}`} className="museum-card rounded-lg p-5">
            <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-museum-gold">
              <span>{note.name}</span>
              <span>{note.time}</span>
            </div>
            <p className="mt-4 text-lg leading-8 text-museum-ivory">{note.message}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
