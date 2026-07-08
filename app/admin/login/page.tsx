"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Shield, Lock, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

// Mock admin data
const mockAdmins = {
  admin: { password: "admin123", name: "System Administrator", role: "admin" },
  superadmin: { password: "super123", name: "Super Administrator", role: "superadmin" },
}

export default function AdminLogin() {
  const [adminId, setAdminId] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const router = useRouter()

  const handleLogin = () => {
    const admin = mockAdmins[adminId as keyof typeof mockAdmins]
    if (admin && admin.password === password) {
      // Store admin data in localStorage for demo purposes
      localStorage.setItem("currentAdmin", JSON.stringify({ adminId, ...admin }))
      router.push("/admin/dashboard")
    } else {
      setError("Invalid Admin ID or password")
    }
  }

return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-100">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center">
          <div className="flex flex-col items-center mb-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="mb-2">
                <ArrowLeft className="h-4 w-4 " />
                Back
              </Button>
            </Link>
            <Shield className="h-8 w-8 text-red-600" />
          </div>
          <CardTitle className="text-2xl">Admin Login</CardTitle>
          <CardDescription>Secure access for administrators only</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="adminId">Admin ID</Label>
            <Input
              id="adminId"
              value={adminId}
              onChange={(e) => setAdminId(e.target.value)}
              placeholder="Enter your Admin ID"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>
          {error && <div className="text-red-500 text-sm text-center">{error}</div>}
          <Button onClick={handleLogin} className="w-full bg-red-600 hover:bg-red-700">
            <Lock className="mr-2 h-4 w-4" />
            Admin Sign In
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}