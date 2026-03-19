import { useDispatch } from "react-redux";
import { setSearch, setFilterType } from "../features/leaveSlice";

export default function Filter() {
  const dispatch = useDispatch();

  return (
    <div className="flex gap-2 mb-4">
      <input
        placeholder="Search name..."
        className="border p-2 rounded w-full"
        onChange={(e) => dispatch(setSearch(e.target.value))}
      />

      <select
        className="border p-2 rounded"
        onChange={(e) => dispatch(setFilterType(e.target.value))}
      >
        <option value="All">All</option>
        <option>Sick</option>
        <option>Casual</option>
        <option>Emergency</option>
        <option>Vacation</option>
        <option>Half-Day</option>
      </select>
    </div>
  );
}