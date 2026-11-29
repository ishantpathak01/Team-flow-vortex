import { useState } from "react";

const members = ["Ishant", "Harsh", "Vivek", "Yash", "Trapti", "Sudiksha", "Samraddh", "Kishan"];

const initialActivity = [
  { text: "Ishant reviewed the Team page pull request", time: "2h ago" },
  { text: "Sudiksha started the Milestones UI", time: "5h ago" },
];

function ActivityPage() {
  const [activity, setActivity] = useState(initialActivity);
  const [who, setWho] = useState("Sudiksha");
  const [text, setText] = useState("");

  const addActivity = () => {
    if (!text.trim()) return;
    setActivity([{ text: `${who} ${text.trim()}`, time: "just now" }, ...activity]);
    setText("");
  };

  return (
    <div className="min-h-screen bg-[#03120e] text-white p-8">
      <h1 className="text-3xl font-bold">Activity</h1>
      <p className="mt-1 text-sm text-gray-400">Recent updates across the project</p>

      <div className="mt-6 flex flex-wrap gap-3 rounded-2xl border border-emerald-900 bg-emerald-950/40 p-4">
        <select
          value={who}
          onChange={(e) => setWho(e.target.value)}
          className="rounded-xl border border-emerald-900 bg-[#03120e] px-3 py-2 outline-none"
        >
          {members.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addActivity()}
          placeholder="What did you work on? e.g. finished the Notes page"
          className="min-w-[220px] flex-1 rounded-xl border border-emerald-900 bg-transparent px-4 py-2 outline-none focus:border-emerald-400"
        />
        <button onClick={addActivity} className="rounded-xl bg-emerald-400 px-4 py-2 font-semibold text-black">
          + Add activity
        </button>
      </div>

      <div className="mt-6 space-y-3">
        {activity.map((a, i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-xl border border-emerald-900 bg-emerald-950/40 p-4"
          >
            <span>{a.text}</span>
            <span className="text-sm text-gray-400">{a.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ActivityPage;
