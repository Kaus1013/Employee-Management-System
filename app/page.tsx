"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, User, Shield } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <img src="/Accentiqa.png" alt="Accentiqa Logo" className="h-13 w-auto" />
          </div>
          <CardTitle className="text-2xl">Employee Management System</CardTitle>
          <CardDescription>Choose your login type</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Link href="/user/login" className="w-full">
            <Button className="w-full bg-transparent" variant="outline">
              <User className="mr-2 h-4 w-4" />
              Employee Login
            </Button>
          </Link>
          <Link href="/admin/login" className="w-full">
            <Button className="w-full">
              <Shield className="mr-2 h-4 w-4" />
              Admin Login
            </Button>
          </Link>
        </CardContent>
  
      </Card>
    </div>
  )
}
