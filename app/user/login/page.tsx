"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Lock, User, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

// Mock user data
const mockUsers = {
  EMP001: { password: "user123", name: "John Doe", role: "employee" },
  EMP002: { password: "user123", name: "Jane Smith", role: "employee" },
  EMP003: { password: "user123", name: "Mike Johnson", role: "employee" },
}

export default function UserLogin() {
  const [userId, setUserId] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const router = useRouter()

  const handleLogin = () => {
    const user = mockUsers[userId as keyof typeof mockUsers]
    if (user && user.password === password) {
      // Store user data in localStorage for demo purposes
      localStorage.setItem("currentUser", JSON.stringify({ userId, ...user }))
      router.push("/user/home")
    } else {
      setError("Invalid Employee ID or password")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center">
          <div className="flex justify-between items-center mb-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </Link>
            <User className="h-8 w-8 text-blue-600" />
            <div></div>
          </div>
          <CardTitle className="text-2xl">Employee Login</CardTitle>
          <CardDescription>Enter your employee credentials</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="userId">Employee ID</Label>
            <Input
              id="userId"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="Enter your Employee ID"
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
          <Button onClick={handleLogin} className="w-full">
            <Lock className="mr-2 h-4 w-4" />
            Sign In
          </Button>
          <div className="text-xs text-gray-500 mt-4 space-y-1">
            <p>
              <strong>Demo Credentials:</strong>
            </p>
            <p>Employee ID: EMP001, Password: user123</p>
            <p>Employee ID: EMP002, Password: user123</p>
            <p>Employee ID: EMP003, Password: user123</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
