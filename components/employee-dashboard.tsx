"use client"
import { Building2, FileText, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Employee } from "../data/mock-data"

export function EmployeeDashboard({ user, onLogout }: { user: any; onLogout: () => void }) {
  const employeeData = Employee.find((emp) => emp.id === user.id) || mockEmployees[0]

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Building2 className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-xl font-semibold">Employee Portal</h1>
              <p className="text-sm text-gray-600">Personal Dashboard</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge variant="secondary">EMPLOYEE</Badge>
            <span className="text-sm text-gray-600">Welcome, {user.name}</span>
            <Button variant="outline" onClick={onLogout}>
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
            <TabsList className="grid w-full grid-cols-6">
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

function PersonalInfoTab({ employee }: { employee: any }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-600">Full Name</label>
              <p className="font-medium">{employee.personalInfo.fullName}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Employee ID</label>
              <p className="font-medium">{employee.id}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Date of Birth</label>
              <p className="font-medium">{employee.personalInfo.dateOfBirth}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Gender</label>
              <p className="font-medium">{employee.personalInfo.gender}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Blood Group</label>
              <p className="font-medium">{employee.personalInfo.bloodGroup}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Marital Status</label>
              <p className="font-medium">{employee.personalInfo.maritalStatus}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-600">Official Email</label>
            <p className="font-medium">{employee.personalInfo.email}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Personal Email</label>
            <p className="font-medium">{employee.personalInfo.personalEmail}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Contact Number</label>
            <p className="font-medium">{employee.personalInfo.contactNumber}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Current Address</label>
            <p className="font-medium">{employee.personalInfo.currentAddress}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Permanent Address</label>
            <p className="font-medium">{employee.personalInfo.permanentAddress}</p>
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Emergency Contact</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-600">Name</label>
              <p className="font-medium">{employee.personalInfo.emergencyContact.name}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Relationship</label>
              <p className="font-medium">{employee.personalInfo.emergencyContact.relationship}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Contact Number</label>
              <p className="font-medium">{employee.personalInfo.emergencyContact.contactNumber}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function JobDetailsTab({ employee }: { employee: any }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Current Position</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-600">Position</label>
              <p className="font-medium">{employee.jobDetails.position}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Department</label>
              <p className="font-medium">{employee.jobDetails.department}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Join Date</label>
              <p className="font-medium">{employee.jobDetails.joinDate}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Employment Type</label>
              <p className="font-medium">{employee.jobDetails.employmentType}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Reporting Manager</label>
              <p className="font-medium">{employee.jobDetails.reportingManager}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Work Location</label>
              <p className="font-medium">{employee.jobDetails.workLocation}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Status</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-600">Current Status</label>
            <div className="mt-1">
              <Badge variant={employee.status === "Active" ? "default" : "secondary"}>{employee.status}</Badge>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Probation Period</label>
            <p className="font-medium">{employee.jobDetails.probationPeriod}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Notice Period</label>
            <p className="font-medium">{employee.jobDetails.noticePeriod}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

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

function BankDetailsTab({ employee }: { employee: any }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Bank Account Information</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-600">Account Number</label>
            <p className="font-medium">****{employee.bankDetails.accountNumber.slice(-4)}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Bank Name</label>
            <p className="font-medium">{employee.bankDetails.bankName}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Branch</label>
            <p className="font-medium">{employee.bankDetails.branch}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">IFSC Code</label>
            <p className="font-medium">{employee.bankDetails.ifscCode}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
