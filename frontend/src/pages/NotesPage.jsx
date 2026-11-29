import { useState } from "react";

const initialNotes = [
  { title: "Git workflow", body: "Separate branches for everyone. No direct push to main." },
  { title: "UI guidelines", body: "Reusable components and responsive design on every page." },
];

function NotesPage() {
  const [notes, setNotes] = useState(initialNotes);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const addNote = () => {
    if (!title.trim()) return;
    setNotes([{ title: title.trim(), body: body.trim() }, ...notes]);
    setTitle("");
    setBody("");
  };

  return (
    <div className="min-h-screen bg-[#03120e] text-white p-8">
      <h1 className="text-3xl font-bold">Project Notes</h1>
      <p className="mt-1 text-sm text-gray-400">Shared decisions and ideas</p>

      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-emerald-900 bg-emerald-950/40 p-5 sm:max-w-xl">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title"
          className="rounded-xl border border-emerald-900 bg-transparent px-4 py-2 outline-none focus:border-emerald-400"
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write your note..."
          rows={3}
          className="rounded-xl border border-emerald-900 bg-transparent px-4 py-2 outline-none focus:border-emerald-400"
        />
        <button onClick={addNote} className="self-start rounded-xl bg-emerald-400 px-4 py-2 font-semibold text-black">
          + Add note
        </button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {notes.map((n, i) => (
          <div key={i} className="rounded-2xl border border-emerald-900 bg-emerald-950/40 p-5">
            <h2 className="font-semibold">{n.title}</h2>
            <p className="mt-2 text-sm text-gray-400">{n.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NotesPage;
