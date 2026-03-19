import LeaveForm from "./components/LeaveForm";
import LeaveList from "./components/LeaveList";
import Filter from "./components/Filter";

export default function App() {
  return (
    <div className="min-h-screen bg-[#f5efe6] p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Leave Management System
      </h1>

      <div className="max-w-xl mx-auto">
        <Filter />
        <LeaveForm />
        <LeaveList />
      </div>
    </div>
  );
}