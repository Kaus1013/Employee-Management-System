""use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Building2, Download, FileText, LogOut } from "lucide-react"
import { Employee } from "@/data/mock-data"

export default function UserHome() {
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [employeeData, setEmployeeData] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("currentUser")
    if (!userData) {
      router.push("/user/login")
      return
    }

    const user = JSON.parse(userData)
    setCurrentUser(user)

    // Find employee data
    const empData = Employee.find((emp) => emp.id === user.userId)
    setEmployeeData(empData)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("currentUser")
    router.push("/")
  }

  if (!currentUser || !employeeData) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Building2 className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-xl font-semibold">Employee Portal</h1>
              <p className="text-sm text-gray-600">Welcome, {currentUser.name}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge variant="secondary">EMPLOYEE</Badge>
            <span className="text-sm text-gray-600">{currentUser.userId}</span>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">My Profile</h2>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Download Profile
            </Button>
          </div>

          <Tabs defaultValue="personal" className="space-y-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="personal">Personal</TabsTrigger>
              <TabsTrigger value="job">Job Details</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="bank">Bank Details</TabsTrigger>
            </TabsList>

            <TabsContent value="personal">
              <PersonalInfoTab employee={employeeData} />
            </TabsContent>

            <TabsContent value="job">
              <JobDetailsTab employee={employeeData} />
            </TabsContent>

            <TabsContent value="documents">
              <DocumentsTab employee={employeeData} />
            </TabsContent>

            <TabsContent value="bank">
              <BankDetailsTab employee={employeeData} />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}

// Personal Info Tab
function PersonalInfoTab({ employee }: { employee: any }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Info label="Full Name" value={employee.personalInfo.fullName} />
            <Info label="Employee ID" value={employee.id} />
            <Info label="Date of Birth" value={employee.personalInfo.dateOfBirth} />
            <Info label="Gender" value={employee.personalInfo.gender} />
            <Info label="Blood Group" value={employee.personalInfo.bloodGroup} />
            <Info label="Marital Status" value={employee.personalInfo.maritalStatus} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Info label="Official Email" value={employee.personalInfo.email} />
          <Info label="Personal Email" value={employee.personalInfo.personalEmail} />
          <Info label="Contact Number" value={employee.personalInfo.contactNumber} />
          <Info label="Current Address" value={employee.personalInfo.currentAddress} />
          <Info label="Permanent Address" value={employee.personalInfo.permanentAddress} />
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Emergency Contact</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <Info label="Name" value={employee.personalInfo.emergencyContact.name} />
            <Info label="Relationship" value={employee.personalInfo.emergencyContact.relationship} />
            <Info label="Contact Number" value={employee.personalInfo.emergencyContact.contactNumber} />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Job Details Tab
function JobDetailsTab({ employee }: { employee: any }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Current Position</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Info label="Position" value={employee.jobDetails.position} />
            <Info label="Department" value={employee.jobDetails.department} />
            <Info label="Join Date" value={employee.jobDetails.joinDate} />
            <Info label="Employment Type" value={employee.jobDetails.employmentType} />
            <Info label="Reporting Manager" value={employee.jobDetails.reportingManager} />
            <Info label="Work Location" value={employee.jobDetails.workLocation} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-4">
          <Info label="Probation Period" value={employee.jobDetails.probationPeriod} />
          <Info label="Notice Period" value={employee.jobDetails.noticePeriod} />
        </CardContent>
      </Card>
    </div>
  )
}

// Documents Tab
function DocumentsTab({ employee }: { employee: any }) {
  const documentCategories = [
    { title: "Identity Documents", docs: employee.documents.identityProofs },
    { title: "Educational Documents", docs: employee.documents.educationalDocuments },
    { title: "Employment Forms", docs: employee.documents.employmentForms },
  ]

  return (
    <div className="space-y-6">
      {documentCategories.map((category, index) => (
        <Card key={index}>
          <CardHeader>
            <CardTitle>{category.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {category.docs.map((doc: any, docIndex: number) => (
                <div key={docIndex} className="border rounded-lg p-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">{doc.name}</p>
                      <p className="text-xs text-gray-600">{doc.type}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <FileText className="h-3 w-3 mr-1" />
                        View
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="h-3 w-3 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

// Bank Details Tab
function BankDetailsTab({ employee }: { employee: any }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Bank Account Information</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <Info label="Account Number" value={`****${employee.bankDetails.accountNumber.slice(-4)}`} />
          <Info label="Bank Name" value={employee.bankDetails.bankName} />
          <Info label="Branch" value={employee.bankDetails.branch} />
          <Info label="IFSC Code" value={employee.bankDetails.ifscCode} />
        </div>
      </CardContent>
    </Card>
  )
}

// Shared Info display
function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-600">{label}</label>
      <p className="font-medium">{value}</p>
    </div>
  )
}
