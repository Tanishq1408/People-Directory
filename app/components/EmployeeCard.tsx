import { Employee } from "../data/employees"
import { Card, CardContent } from "@/components/ui/card"

interface EmployeeCardProps {
  employee: Employee
  onClick: (employee: Employee) => void
}

const departmentColors: Record<string, string> = {
  "People Tech": "bg-violet-100 text-violet-800",
  Payments: "bg-blue-100 text-blue-800",
  Platform: "bg-slate-100 text-slate-800",
  Merchant: "bg-emerald-100 text-emerald-800",
  People: "bg-pink-100 text-pink-800",
  Legal: "bg-amber-100 text-amber-800",
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

function getAvatarColor(name: string) {
  const colors = ["bg-violet-500", "bg-blue-500", "bg-emerald-500", "bg-rose-500", "bg-amber-500", "bg-cyan-500"]
  const index = name.charCodeAt(0) % colors.length
  return colors[index]
}

export default function EmployeeCard({ employee, onClick }: EmployeeCardProps) {
  const colorClass = departmentColors[employee.department] ?? "bg-gray-100 text-gray-800"
  const avatarColor = getAvatarColor(employee.name)

  return (
    <Card
      className="cursor-pointer hover:shadow-md transition-shadow duration-200 hover:-translate-y-0.5"
      onClick={() => onClick(employee)}
    >
      <CardContent className="p-5">
        <div className="flex items-center gap-4">
          <div
            className={`${avatarColor} w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-sm shrink-0`}
          >
            {getInitials(employee.name)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-gray-900 truncate">{employee.name}</p>
            <p className="text-sm text-gray-500 truncate">{employee.role}</p>
            <p className="text-xs text-gray-400 mt-0.5">{employee.location}</p>
          </div>
        </div>
        <div className="mt-3">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>
            {employee.department}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
