import { Employee } from "../data/employees"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

interface EmployeeDetailProps {
  employee: Employee | null
  onClose: () => void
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
  return colors[name.charCodeAt(0) % colors.length]
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

export default function EmployeeDetail({ employee, onClose }: EmployeeDetailProps) {
  if (!employee) return null

  const avatarColor = getAvatarColor(employee.name)

  return (
    <Dialog open={!!employee} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-4 mb-2">
            <div
              className={`${avatarColor} w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0`}
            >
              {getInitials(employee.name)}
            </div>
            <div>
              <DialogTitle className="text-xl">{employee.name}</DialogTitle>
              <p className="text-sm text-gray-500 mt-0.5">{employee.role}</p>
            </div>
          </div>
        </DialogHeader>

        <div className="mt-2">
          {[
            { label: "Department", value: employee.department },
            { label: "Location", value: employee.location },
            { label: "Manager", value: employee.manager },
            { label: "Start Date", value: formatDate(employee.startDate) },
            { label: "Email", value: employee.email },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
              <span className="text-sm text-gray-500">{label}</span>
              <span className="text-sm font-medium text-gray-900 text-right">{value}</span>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
