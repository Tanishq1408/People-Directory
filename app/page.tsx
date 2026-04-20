"use client"

import { useState, useMemo } from "react"
import { employees, departments, Employee } from "./data/employees"
import EmployeeCard from "./components/EmployeeCard"
import EmployeeDetail from "./components/EmployeeDetail"
import { Input } from "@/components/ui/input"

export default function PeoplePage() {
  const [search, setSearch] = useState("")
  const [selectedDept, setSelectedDept] = useState("All")
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)

  const filtered = useMemo(() => {
    return employees.filter((e) => {
      const matchesSearch =
        e.name.toLowerCase().includes(search.toLowerCase()) ||
        e.role.toLowerCase().includes(search.toLowerCase())
      const matchesDept = selectedDept === "All" || e.department === selectedDept
      return matchesSearch && matchesDept
    })
  }, [search, selectedDept])

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <span className="text-white text-xs font-bold">S</span>
            </div>
            <span className="text-sm font-medium text-gray-500">SumUp People</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">People Directory</h1>
          <p className="text-gray-500 text-sm mt-1">
            {employees.length} people · {departments.length} departments
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <Input
            placeholder="Search by name or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="sm:max-w-xs bg-white"
          />
          <div className="flex gap-2 flex-wrap">
            {["All", ...departments].map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  selectedDept === dept
                    ? "bg-gray-900 text-white"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-gray-400"
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <p className="text-sm text-gray-400 mb-4">
          {filtered.length} {filtered.length === 1 ? "person" : "people"} found
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((employee) => (
              <EmployeeCard key={employee.id} employee={employee} onClick={setSelectedEmployee} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No people found</p>
            <p className="text-gray-300 text-sm mt-1">Try a different name, role, or department</p>
          </div>
        )}
      </div>

      {/* Modal */}
      <EmployeeDetail employee={selectedEmployee} onClose={() => setSelectedEmployee(null)} />
    </main>
  )
}
