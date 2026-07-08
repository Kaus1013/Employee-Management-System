"use client"

import { useState } from "react"
import {
  Building2,
  Users,
  FileText,
  Calendar,
  BarChart3,
  UserPlus,
  Download,
  PrinterIcon as Print,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { EmployeeManagement } from "./employee-management"
import { AddEmployeeForm } from "./add-employee-form"
import { Employee } from "../data/mock-data"

export function AdminDashboard({ user, onLogout }: { user: any; onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [employees, setEmployees] = useState<Employee[]>([]) // ✅ empty list of employees


 const stats = {
  totalEmployees: employees.length,

  activeEmployees: employees.filter((emp) => emp.status === "Active").length,

  departments: [
    ...new Set(employees.map((emp) => emp.jobDetails?.department ?? "Unknown")),
  ].length,

  avgSalary:
    employees.length > 0
      ? Math.round(
          employees.reduce((sum, emp) => sum + (emp.bankDetails?.salary ?? 0), 0) / employees.length
        )
      : 0,
}


  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardOverview stats={stats} employees={employees} />
      case "employees":
        return <EmployeeManagement employees={employees} setEmployees={setEmployees} />
      case "add-employee":
        return <AddEmployeeForm employees={employees} setEmployees={setEmployees} setActiveTab={setActiveTab} />
      default:
        return <DashboardOverview stats={stats} employees={employees} />
    }
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-purple-50">
      <AdminHeader user={user} onLogout={onLogout} activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="container mx-auto px-4 py-8">{renderContent()}</main>
    </div>
  )
}

function AdminHeader({ user, onLogout, activeTab, setActiveTab }: any) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "employees", label: "Employees", icon: Users },
    { id: "add-employee", label: "Add Employee", icon: UserPlus },
   
  ]

  return (
    <header className="bg-gradient-to-r from-white via-blue-100 to-purple-100 shadow-sm border-b border-blue-100">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center space-x-4">
            <Building2 className="h-8 w-8 text-blue-500" />
            <div>
              <h1 className="text-xl font-bold text-blue-800">HR Management System</h1>
              <p className="text-sm text-blue-400">Comprehensive Employee Management</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge variant="secondary" className="bg-blue-100 text-blue-700 border border-blue-300 font-semibold">{user.role.replace("_", " ").toUpperCase()}</Badge>
            <span className="text-sm text-blue-700 font-medium">Welcome, {user.name}</span>
            <Button variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100" onClick={onLogout}>
              Logout
            </Button>
          </div>
        </div>
        <nav className="flex space-x-1 overflow-x-auto">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors duration-200 font-semibold ${
                  activeTab === item.id
                    ? "bg-blue-100 text-blue-700 border border-blue-300 shadow"
                    : "text-blue-700 hover:bg-blue-50"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            )
          })}
        </nav>
      </div>
    </header>
  )
}

function DashboardOverview({ stats, employees }: { stats: any; employees: any[] }) {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 drop-shadow-lg px-4 py-2 rounded-lg shadow border border-blue-200">
          Dashboard Overview
        </h2>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm" className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 border-purple-300 shadow">
            <Print className="h-4 w-4 mr-2" />
            Print Report
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        <Card className="bg-gradient-to-br from-cyan-200 via-blue-100 to-white shadow-lg border-cyan-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-cyan-900">Total Employees</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-extrabold text-cyan-700 drop-shadow">{stats.totalEmployees}</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-purple-200 via-purple-100 to-white shadow-lg border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-purple-900">Departments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-extrabold text-purple-700 drop-shadow">{stats.departments}</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-orange-200 via-orange-100 to-white shadow-lg border-orange-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-orange-900">Avg Salary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-extrabold text-orange-700 drop-shadow">₹{stats.avgSalary.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
        <Card className="bg-gradient-to-br from-white via-blue-50 to-purple-50 shadow-lg border-blue-100">
          <CardHeader>
            <CardTitle className="text-blue-800 font-extrabold">Recent Employees</CardTitle>
            <CardDescription className="text-blue-500">Latest employee additions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {employees.slice(0, 5).map((employee) => (
                <div key={employee.id} className="flex items-center justify-between p-3 border rounded-lg bg-gradient-to-r from-cyan-50 via-blue-50 to-purple-50 shadow">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-cyan-200 rounded-full flex items-center justify-center shadow-md">
                      <span className="text-cyan-700 font-extrabold text-lg">
                        {employee.personalInfo.fullName
                          .split(" ")
                          .map((n: string) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <div>
                      <p className="font-bold text-blue-900">{employee.personalInfo.fullName}</p>
                      <p className="text-sm text-purple-700 font-semibold">
                        {employee.jobDetails.position} • {employee.jobDetails.department}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-blue-700">{employee.id}</p>
                    <Badge variant={employee.status === "Active" ? "default" : "secondary"} className={employee.status === "Active" ? "bg-green-400 text-white" : "bg-gray-300 text-gray-700"}>{employee.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}