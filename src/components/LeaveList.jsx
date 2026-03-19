import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchLeaves,
  deleteLeave,
  updateLeave,
} from "../features/leaveSlice";

export default function LeaveList() {
  const dispatch = useDispatch();
  const { leaves, search, filterType } =
    useSelector((state) => state.leave);

  useEffect(() => {
    dispatch(fetchLeaves());
  }, [dispatch]);

  const filtered = leaves.filter((l) => {
    return (
      l.name.toLowerCase().includes(search.toLowerCase()) &&
      (filterType === "All" || l.type === filterType)
    );
  });

  return (
    <div className="mt-6 space-y-3">
      {filtered.map((l) => (
        <div key={l.id} className="bg-white p-4 rounded shadow">
          <h3 className="font-bold">{l.name}</h3>
          <p>{l.type}</p>
          <p>{l.start} → {l.end}</p>
          <p>{l.reason}</p>

          <div className="flex gap-2 mt-2">
            <button
              onClick={() =>
                dispatch(updateLeave({ id: l.id, status: "Approved" }))
              }
              className="bg-green-500 text-white px-2"
            >
              Approve
            </button>

            <button
              onClick={() =>
                dispatch(updateLeave({ id: l.id, status: "Rejected" }))
              }
              className="bg-yellow-500 text-white px-2"
            >
              Reject
            </button>

            <button
              onClick={() => dispatch(deleteLeave(l.id))}
              className="bg-red-500 text-white px-2"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}