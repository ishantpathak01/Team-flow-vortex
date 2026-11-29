import { useState } from "react";

const initialMembers = [
  { name: "Ishant", role: "Technical Head", desc: "Guides architecture and reviews every pull request." },
  ...["Harsh", "Vivek", "Yash", "Trapti", "Sudiksha", "Samraddh", "Kishan"].map((name) => ({
    name,
    role: "Team Member",
    desc: "Building core features for the TeamFlow app.",
  })),
];

function TeamPage() {
  const [members, setMembers] = useState(initialMembers);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState("");

  const filtered = members.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  const addMember = () => {
    if (!newName.trim()) return;
    setMembers([
      ...members,
      { name: newName.trim(), role: "Team Member", desc: "Building core features for the TeamFlow app." },
    ]);
    setNewName("");
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-[#03120e] text-white p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Our Team</h1>
          <p className="mt-1 text-sm text-gray-400">{members.length} members building TeamFlow</p>
        </div>
        <div className="flex gap-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search members"
            className="rounded-xl border border-emerald-900 bg-transparent px-4 py-2 outline-none focus:border-emerald-400"
          />
          <button
            onClick={() => setShowForm(!showForm)}
            className="rounded-xl bg-emerald-400 px-4 py-2 font-semibold text-black hover:bg-emerald-300"
          >
            + Add member
          </button>
        </div>
      </div>

      {showForm && (
        <div className="mt-6 flex gap-3">
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Member name"
            className="rounded-xl border border-emerald-900 bg-transparent px-4 py-2 outline-none focus:border-emerald-400"
          />
          <button onClick={addMember} className="rounded-xl bg-emerald-400 px-4 py-2 font-semibold text-black">
            Add
          </button>
        </div>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((m) => (
          <div key={m.name} className="rounded-2xl border border-emerald-900 bg-emerald-950/40 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-400 font-bold text-black">
                {m.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <h2 className="font-semibold">{m.name}</h2>
                <span className="rounded-full bg-emerald-900 px-2 py-0.5 text-xs text-emerald-300">{m.role}</span>
              </div>
            </div>
            <p className="mt-3 text-sm text-gray-400">{m.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TeamPage;
