function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      
      {/* Sidebar */}
      <aside className="w-64 bg-blue-900 text-white p-6">
        <h1 className="text-2xl font-bold mb-8">EMS</h1>
        <ul className="space-y-4">
          <li className="hover:text-blue-300 cursor-pointer">Dashboard</li>
          <li className="hover:text-blue-300 cursor-pointer">Attendance</li>
          <li className="hover:text-blue-300 cursor-pointer">Leave Management</li>
          <li className="hover:text-blue-300 cursor-pointer">Reimbursement</li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-semibold text-gray-800">
            Employee Dashboard
          </h2>
          <div className="w-10 h-10 rounded-full bg-blue-500"></div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-500">Today Hours</p>
            <h3 className="text-2xl font-bold">7.5 hrs</h3>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-500">Leaves Remaining</p>
            <h3 className="text-2xl font-bold">10</h3>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-500">Pending Claims</p>
            <h3 className="text-2xl font-bold">2</h3>
          </div>
        </div>

        {/* Activity Section */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold mb-4">
            Weekly Activity
          </h3>
          <div className="flex gap-2">
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className={`h-10 w-10 rounded ${
                  i % 2 === 0 ? "bg-green-400" : "bg-yellow-400"
                }`}
              ></div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}

export default App;
