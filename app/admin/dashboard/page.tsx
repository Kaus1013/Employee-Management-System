"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Building2,
  Users,
  UserPlus,
  FileText,
  Calendar,
  BarChart3,
  Download,
  PrinterIcon as Print,
  LogOut,
  Shield,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { type Employee} from "@/data/mock-data"  
import { EmployeeManagement } from "@/components/employee-management"
import { AddEmployeeForm } from "@/components/add-employee-form"

export default function AdminDashboard() {
  const [currentAdmin, setCurrentAdmin] = useState<any>(null)
  const [activeTab, setActiveTab] = useState("dashboard")
  const [employees, setEmployees] = useState<Employee[]>([])
  const router = useRouter()
useEffect(() => {
  const adminData = localStorage.getItem("currentAdmin")
  if (!adminData) {
    router.push("/admin/login")
    return
  }
  


  const admin = JSON.parse(adminData)
  setCurrentAdmin(admin)

  const fetchEmployees = async () => {
    try {
      const res = await fetch("http://192.168.0.112:5000/get-all-employees") 
      if (!res.ok) {
        const html = await res.text()
        console.error(` Server responded with status ${res.status}:`, html)
        return
      }
      const contentType = res.headers.get("content-type")

      if (!contentType || !contentType.includes("application/json")) {
        const html = await res.text()
        console.error(" Response is not JSON. HTML content received:", html)
        return
      }
      const data = await res.json()
      setEmployees(data)
    } catch (err) {
      console.error(" Error fetching employees:", err)
    }
  }

  fetchEmployees()
}, [router])
const handleLogout = () => {
  localStorage.removeItem("currentAdmin")
  router.push("/")
}


  if (!currentAdmin) {
    return <div>Loading...</div>
  }

const stats = {
  totalEmployees: employees.length,

  departments: [
    ...new Set(
      employees.map((emp) => emp?.jobDetails?.department || "Unassigned")
    ),
  ].length,

  avgSalary:
    employees.length > 0
      ? Math.round(
          employees.reduce(
            (sum, emp) => sum + (emp?.bankDetails?.salary || 0),
            0
          ) / employees.length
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
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100">
      <AdminHeader admin={currentAdmin} onLogout={handleLogout} activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="container mx-auto px-4 py-8">{renderContent()}</main>
    </div>
  )
}

function AdminHeader({ admin, onLogout, activeTab, setActiveTab }: any) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "employees", label: "Employees", icon: Users },
    { id: "add-employee", label: "Add Employee", icon: UserPlus },
  ]

  return (
    <header className="bg-gradient-to-r from-cyan-700 via-blue-700 to-purple-700 shadow-lg border-b border-blue-300">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center space-x-4">
            <img src="/Accentiqa.png" alt="Accentiqa Logo" className="h-12 w-12 rounded-full object-cover border-2 border-white shadow-lg" />
            <div>
              <h1 className="text-2xl font-extrabold text-white tracking-wider drop-shadow-lg">ACCENTIQA MANAGEMENT SYSTEM</h1>
              <p className="text-sm text-cyan-100 font-semibold">Administrator Dashboard</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Shield className="h-5 w-5 text-yellow-300 drop-shadow" />
            <Badge variant="destructive" className="bg-gradient-to-r from-yellow-300 to-yellow-500 text-gray-900 font-bold shadow">{admin.role.toUpperCase()}</Badge>
            <span className="text-sm text-white font-semibold drop-shadow">Welcome, {admin.name}</span>
            <Button variant="outline" className="bg-black-600 border-purpule-700 text-white hover:bg-white hover:bg-white-700 hover:border-black-700 shadow font-bold" onClick={onLogout}>
              <LogOut className="h-4 w-4 mr-2" />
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
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors duration-200 font-semibold shadow-md ${
                  activeTab === item.id
                    ? "bg-gradient-to-r from-white to-blue-100 text-blue-800 border border-blue-400 shadow-lg"
                    : "text-cyan-100 hover:bg-cyan-800/40 hover:text-yellow-200"
                }`}
              >
                <Icon className={`h-4 w-4 ${activeTab === item.id ? 'text-blue-700' : 'text-yellow-200'}`} />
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
        <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-700 via-blue-700 to-purple-700 drop-shadow-lg">Dashboard Overview</h2>
        <div className="flex space-x-2"></div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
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
      </div>

      {/* Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
        <Card className="bg-gradient-to-br from-white via-blue-50 to-purple-50 shadow-lg border-blue-100">
          <CardHeader>
            <CardTitle className="text-blue-800 font-extrabold">Recent Employees</CardTitle>
            <CardDescription className="text-blue-500">Latest employee additions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
  {employees
    .filter((employee) => employee?.id) // ensures no null/undefined ids
    .slice(0, 5)
    .map((employee) => (
      <div
        key={employee.id}
        className="flex items-center justify-between p-3 border rounded-lg bg-gradient-to-r from-cyan-50 via-blue-50 to-purple-50 shadow"
      >
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-cyan-200 rounded-full flex items-center justify-center shadow-md">
            <span className="text-cyan-700 font-extrabold text-lg">
              {employee.personalInfo?.fullName?.[0] ?? "E"}
            </span>
          </div>
          <div>
            <p className="text-sm font-semibold">{employee.personalInfo?.fullName}</p>
            <p className="text-xs text-gray-500">{employee.jobDetails?.position}</p>
          </div>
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
