"use client"

import { useState } from "react"
import { Search, MoreHorizontal, Eye, Edit, Trash2, Download, PrinterIcon as Print } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { EmployeeDetailsModal } from "./employee-details-modal"
import { useRef } from "react"
import { useReactToPrint } from "react-to-print"

export function EmployeeManagement({ employees, setEmployees }: { employees: any[]; setEmployees: any }) {
  const [selectedEmployee, setSelectedEmployee] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [departmentFilter, setDepartmentFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [updatedEmployee, setUpdatedEmployee] = useState(null)
  const printRef = useRef(null);

  const departments = [
  ...new Set(
    employees
      .map((emp) => emp.jobDetails?.department) // safely access department
      .filter((dept) => dept) // remove undefined/null
  ),
]


  const filteredEmployees = employees
  .filter((emp) => emp.personalInfo?.fullName && emp.jobDetails?.department)
  .filter((emp) => {
    const fullName = emp.personalInfo?.fullName || "";
    const email = emp.personalInfo?.email || "";
    const id = emp.id || "";

    const matchesSearch =
      fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDepartment = departmentFilter === "all" || emp.jobDetails?.department === departmentFilter;
    const matchesStatus = statusFilter === "all" || emp.status === statusFilter;

    return matchesSearch && matchesDepartment && matchesStatus;
  });



  const handleDeleteEmployee = async (id: string) => {
  const confirmed = confirm("Are you sure you want to delete this employee?")
  if (!confirmed) return;

  try {
    const res = await fetch(`http://192.168.0.112:5000/delete-employee/${id}`, {
      method: "DELETE",
    })

    if (res.ok) {

      setEmployees(employees.filter((emp) => emp.id !== id))
      alert("✅ Employee deleted successfully!")
    } else {
      const errorData = await res.json()
      console.error("❌ Error deleting employee:", errorData)
      alert("❌ Failed to delete employee: " + errorData.error)
    }
  } catch (err) {
    console.error("❌ Error during delete:", err)
    alert("❌ Something went wrong while deleting.")
  }
}

  const handleExportEmployee = (employee: any) => {
    window.print();

  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold">Employee Management</h2>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Search & Filter</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search by name, email, or employee ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.map((dept) => (
                  <SelectItem key={dept} value={dept}>
                    {dept}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Employee List */}
      <div className="grid gap-4">
        {filteredEmployees.map((employee) => (
          <Card
  key={
  employee.id ||
  (employee.personalInfo?.email && employee.jobDetails?.joinDate
    ? `${employee.personalInfo.email}-${employee.jobDetails.joinDate}`
    : Math.random().toString(36).slice(2, 8))
}

  className="hover:shadow-md transition-shadow"
>


            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-semibold">
                      <span className="text-blue-600 font-semibold">
  {employee.personalInfo?.fullName
    ? employee.personalInfo.fullName
        .split(" ")
        .map((n: string) => n[0])
        .join("")
    : "NA"}
</span>

                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                     <h3 className="text-lg font-semibold">
  {employee.personalInfo?.fullName}
</h3>
                    </div>
                    <p className="text-gray-600 mb-1">
                      {employee.jobDetails.position} • {employee.jobDetails.department}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                      <span>📧 {employee.personalInfo?.email}</span>
  <span>🆔 {employee.id }</span>
  <span>📅 Joined {employee.jobDetails?.joinDate }</span>
  <span>💰 ₹{employee.bankDetails?.salary?.toLocaleString() }</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" onClick={() => setSelectedEmployee(employee)}>
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setSelectedEmployee(employee)}>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Details
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleExportEmployee(employee)}>
                        <Download className="h-4 w-4 mr-2" />
                        Print Profile
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDeleteEmployee(employee.id)} className="text-red-600">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete Employee
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredEmployees.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-gray-500">No employees found matching your criteria.</p>
          </CardContent>
        </Card>
      )}

      {selectedEmployee && (
        <EmployeeDetailsModal
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
          onUpdate={(updatedEmployee: { id: any }) => {
            setEmployees(employees.map((emp) => (emp.id === updatedEmployee.id ? updatedEmployee : emp)))
            setSelectedEmployee(null)
          }}
        />
      )}
    </div>
  )
}
