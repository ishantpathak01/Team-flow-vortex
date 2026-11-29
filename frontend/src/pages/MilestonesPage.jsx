import { useState } from "react";

const initialMilestones = [
  { title: "Team page", due: "Week 1", progress: 80 },
  { title: "Milestones UI", due: "Week 1", progress: 40 },
  { title: "Notes and Activity pages", due: "Week 1", progress: 20 },
];

function MilestonesPage() {
  const [milestones, setMilestones] = useState(initialMilestones);

  const bump = (index) => {
    setMilestones(
      milestones.map((m, i) => (i === index ? { ...m, progress: Math.min(100, m.progress + 10) } : m))
    );
  };

  return (
    <div className="min-h-screen bg-[#03120e] text-white p-8">
      <h1 className="text-3xl font-bold">Milestones</h1>
      <p className="mt-1 text-sm text-gray-400">Track progress toward key goals</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {milestones.map((m, i) => (
          <div key={m.title} className="rounded-2xl border border-emerald-900 bg-emerald-950/40 p-5">
            <h2 className="font-semibold">{m.title}</h2>
            <p className="mt-1 text-sm text-gray-400">
              Due {m.due} · {m.progress}% done
            </p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-emerald-950">
              <div className="h-full bg-emerald-400" style={{ width: `${m.progress}%` }} />
            </div>
            <button
              onClick={() => bump(i)}
              disabled={m.progress >= 100}
              className="mt-4 rounded-lg border border-emerald-800 px-3 py-1 text-sm text-emerald-300 hover:bg-emerald-900 disabled:opacity-40"
            >
              +10% progress
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MilestonesPage;
