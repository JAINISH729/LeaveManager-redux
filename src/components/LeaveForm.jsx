import { useState } from "react";
import { useDispatch } from "react-redux";
import { addLeave, fetchLeaves } from "../features/leaveSlice";

export default function LeaveForm() {
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    name: "",
    type: "Sick",
    start: "",
    end: "",
    reason: "",
    status: "Pending",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name) return;

    await dispatch(addLeave(form));
    dispatch(fetchLeaves()); // 🔥 IMPORTANT FIX
  };

  return (
    <form
      className="bg-[#fff8f0] border p-5 rounded-xl shadow-md space-y-3"
      onSubmit={handleSubmit}
    >
      <h2 className="text-xl font-semibold text-[#5c3d2e]">
        Apply Leave
      </h2>

      <input
        placeholder="Name"
        className="w-full border p-2 rounded"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <select
        className="w-full border p-2 rounded"
        onChange={(e) => setForm({ ...form, type: e.target.value })}
      >
        <option>Sick</option>
        <option>Casual</option>
        <option>Emergency</option>
        <option>Vacation</option>
        <option>Half-Day</option>
      </select>

      <input
        type="date"
        className="w-full border p-2 rounded"
        onChange={(e) => setForm({ ...form, start: e.target.value })}
      />

      <input
        type="date"
        className="w-full border p-2 rounded"
        onChange={(e) => setForm({ ...form, end: e.target.value })}
      />

      <textarea
        placeholder="Reason"
        className="w-full border p-2 rounded"
        onChange={(e) => setForm({ ...form, reason: e.target.value })}
      />

      <button className="w-full bg-[#6f4e37] text-white py-2 rounded">
        Submit
      </button>
    </form>
  );
}