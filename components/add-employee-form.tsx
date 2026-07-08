"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Save, X } from "lucide-react"

export function AddEmployeeForm({ employees, setEmployees, setActiveTab }: any) {
  const [formData, setFormData] = useState({
    personalInfo: {
      fullName: "",
      email: "",
      personalEmail: "",
      dateOfBirth: "",
      gender: "",
      contactNumber: "",
      currentAddress: "",
      permanentAddress: "",
      maritalStatus: "",
      bloodGroup: "",
      emergencyContact: {
        name: "",
        relationship: "",
        contactNumber: "",
      },
    },
    identityProofs: {
      aadharNumber: "",
      panNumber: "",
      passportNumber: "",
     
    },
    jobDetails: {
      position: "",
      department: "",
      joinDate: "",
      salary: "",
      employmentType: "Full-time",
      reportingManager: "",
      workLocation: "",
      probationPeriod: "6 months",
      noticePeriod: "2 months",
    },
    educationalDetails: {
      tenth: { school: "", board: "", year: "", percentage: "" },
      twelfth: { school: "", board: "", year: "", percentage: "" },
      graduation: { college: "", degree: "", year: "", cgpa: "" },
      postGraduation: { college: "", degree: "", year: "", cgpa: "" },
    },
    previousEmployment: {
      company: "",
      position: "",
      duration: "",
      lastSalary: "",
      isFresher: false,
    },
    bankDetails: {
      accountNumber: "",
      bankName: "",
      branch: "",
      ifscCode: ""
    },
  })

  const generateEmployeeId = () => {
  const numericIds = employees
    .map((emp: any) => {
      if (emp?.id && typeof emp.id === "string" && emp.id.startsWith("EMP")) {
        return Number.parseInt(emp.id.replace("EMP", ""))
      }
      return null
    })
    .filter((id): id is number => id !== null)  // ✅ Type-safe filter

  const lastId = numericIds.length > 0 ? Math.max(...numericIds) : 0
  return `EMP${String(lastId + 1).padStart(3, "0")}`
}



  const handleSubmit = async () => {
  const employeeId = generateEmployeeId()

  const starSchemaData = {
    factEmployee: {
      id: employeeId,
      status: "Active",
    },
    dimPersonalInfo: {
      employeeId,
      ...formData.personalInfo,
    },
    dimIdentityProofs: {
      employeeId,
      ...formData.identityProofs,
    },
    dimJobDetails: {
      employeeId,
      ...formData.jobDetails,
    },
    dimEducationalDetails: {
      employeeId,
      ...formData.educationalDetails,
    },
    dimPreviousEmployment: {
      employeeId,
      ...formData.previousEmployment,
    },
    dimBankDetails: {
      employeeId,
      ...formData.bankDetails,
    },
    dimDocuments: {
      employeeId,
      identityProofs: [
        { name: "Aadhar Card", type: "PDF", uploadDate: "", mandatory: true },
        { name: "PAN Card", type: "PDF", uploadDate: "", mandatory: true },
        { name: "Passport Photo", type: "PDF", uploadDate: "", mandatory: true },
      ],
      educationalDocuments: [
        { name: "10th Mark Sheet", type: "PDF", uploadDate: "", mandatory: true },
        { name: "12th Mark Sheet", type: "PDF", uploadDate: "", mandatory: true },
        { name: "Degree Certificate", type: "PDF", uploadDate: "", mandatory: true },
        { name: "Consolidated Marks Memo", type: "PDF", uploadDate: "", mandatory: true },
      ],
      employmentForms: [
        { name: "Employee Joining Form", type: "PDF", uploadDate: "", mandatory: true },
      ],
    },
  }

  try {
    const response = await fetch("http://127.0.0.1:5000/add-employee", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(starSchemaData),
    })

    if (response.ok) {
      setEmployees([
  ...employees,
  {
    id: employeeId,
    status: "Active",
    personalInfo: formData.personalInfo,
    identityProofs: formData.identityProofs,
    jobDetails: formData.jobDetails,
    educationalDetails: formData.educationalDetails,
    previousEmployment: formData.previousEmployment,
    bankDetails: formData.bankDetails,
    
  },
])

      setActiveTab("employees")
    } else {
      console.error("Failed to add employee")
    }
  } catch (error) {
    console.error("Error submitting employee data:", error)
  }
}

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Add New Employee</h2>
        <Button variant="outline" onClick={() => setActiveTab("employees")}>
          <X className="h-4 w-4 mr-2" />
          Cancel
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Employee Information</CardTitle>
          <CardDescription>All fields marked with * are mandatory</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">
              Personal Information <span className="text-red-500">*</span>
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fullName">
                  Full Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="fullName"
                  value={formData.personalInfo.fullName}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      personalInfo: { ...formData.personalInfo, fullName: e.target.value },
                    })
                  }
                  required
                />
              </div>
              <div>
                <Label htmlFor="email">
                  Official Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.personalInfo.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      personalInfo: { ...formData.personalInfo, email: e.target.value },
                    })
                  }
                  required
                />
              </div>
              <div>
                <Label htmlFor="personalEmail">
                  Personal Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="personalEmail"
                  type="email"
                  value={formData.personalInfo.personalEmail}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      personalInfo: { ...formData.personalInfo, personalEmail: e.target.value },
                    })
                  }
                  required
                />
              </div>
              <div>
                <Label htmlFor="dateOfBirth">
                  Date of Birth <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.personalInfo.dateOfBirth}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      personalInfo: { ...formData.personalInfo, dateOfBirth: e.target.value },
                    })
                  }
                  required
                />
              </div>
              <div>
                <Label htmlFor="gender">
                  Gender <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.personalInfo.gender}
                  onValueChange={(value) =>
                    setFormData({
                      ...formData,
                      personalInfo: { ...formData.personalInfo, gender: value },
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="contactNumber">
                  Contact Number <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="contactNumber"
                  value={formData.personalInfo.contactNumber}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      personalInfo: { ...formData.personalInfo, contactNumber: e.target.value },
                    })
                  }
                  required
                />
              </div>
              <div>
                <Label htmlFor="bloodGroup">
                  Blood Group <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.personalInfo.bloodGroup}
                  onValueChange={(value) =>
                    setFormData({
                      ...formData,
                      personalInfo: { ...formData.personalInfo, bloodGroup: value },
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select blood group" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="A+">A+</SelectItem>
                    <SelectItem value="A-">A-</SelectItem>
                    <SelectItem value="B+">B+</SelectItem>
                    <SelectItem value="B-">B-</SelectItem>
                    <SelectItem value="AB+">AB+</SelectItem>
                    <SelectItem value="AB-">AB-</SelectItem>
                    <SelectItem value="O+">O+</SelectItem>
                    <SelectItem value="O-">O-</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="maritalStatus">
                  Marital Status <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.personalInfo.maritalStatus}
                  onValueChange={(value) =>
                    setFormData({
                      ...formData,
                      personalInfo: { ...formData.personalInfo, maritalStatus: value },
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select marital status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Single">Single</SelectItem>
                    <SelectItem value="Married">Married</SelectItem>
                    <SelectItem value="Divorced">Divorced</SelectItem>
                    <SelectItem value="Widowed">Widowed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div>
                <Label htmlFor="currentAddress">
                  Current Address <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="currentAddress"
                  value={formData.personalInfo.currentAddress}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      personalInfo: { ...formData.personalInfo, currentAddress: e.target.value },
                    })
                  }
                  required
                />
              </div>
              <div>
                <Label htmlFor="permanentAddress">
                  Permanent Address <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="permanentAddress"
                  value={formData.personalInfo.permanentAddress}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      personalInfo: { ...formData.personalInfo, permanentAddress: e.target.value },
                    })
                  }
                  required
                />
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="border-t pt-4">
              <h4 className="text-md font-semibold mb-4">
                Emergency Contact <span className="text-red-500">*</span>
              </h4>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="emergencyName">
                    Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="emergencyName"
                    value={formData.personalInfo.emergencyContact.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        personalInfo: {
                          ...formData.personalInfo,
                          emergencyContact: {
                            ...formData.personalInfo.emergencyContact,
                            name: e.target.value,
                          },
                        },
                      })
                    }
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="emergencyRelationship">
                    Relationship <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="emergencyRelationship"
                    value={formData.personalInfo.emergencyContact.relationship}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        personalInfo: {
                          ...formData.personalInfo,
                          emergencyContact: {
                            ...formData.personalInfo.emergencyContact,
                            relationship: e.target.value,
                          },
                        },
                      })
                    }
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="emergencyContact">
                    Contact Number <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="emergencyContact"
                    value={formData.personalInfo.emergencyContact.contactNumber}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        personalInfo: {
                          ...formData.personalInfo,
                          emergencyContact: {
                            ...formData.personalInfo.emergencyContact,
                            contactNumber: e.target.value,
                          },
                        },
                      })
                    }
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Job Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">
              Job Details <span className="text-red-500">*</span>
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="position">
                  Position <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="position"
                  value={formData.jobDetails.position}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      jobDetails: { ...formData.jobDetails, position: e.target.value },
                    })
                  }
                  required
                />
              </div>
              <div>
                <Label htmlFor="department">
                  Department <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.jobDetails.department}
                  onValueChange={(value) =>
                    setFormData({
                      ...formData,
                      jobDetails: { ...formData.jobDetails, department: value },
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Engineering">Engineering</SelectItem>
                    <SelectItem value="Product">Product</SelectItem>
                    <SelectItem value="Design">Design</SelectItem>
                    <SelectItem value="Marketing">Marketing</SelectItem>
                    <SelectItem value="Sales">Sales</SelectItem>
                    <SelectItem value="HR">Human Resources</SelectItem>
                    <SelectItem value="Finance">Finance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="joinDate">
                  Join Date <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="joinDate"
                  type="date"
                  value={formData.jobDetails.joinDate}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      jobDetails: { ...formData.jobDetails, joinDate: e.target.value },
                    })
                  }
                  required
                />
              </div>
              <div>
                <Label htmlFor="salary">
                  Salary <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="salary"
                  type="number"
                  value={formData.jobDetails.salary}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      jobDetails: { ...formData.jobDetails, salary: e.target.value },
                    })
                  }
                  required
               />
              </div>
            </div>
          </div>

          {/* Previous Employment */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="isFresher"
                checked={formData.previousEmployment.isFresher}
                onCheckedChange={(checked) =>
                  setFormData({
                    ...formData,
                    previousEmployment: { ...formData.previousEmployment, isFresher: checked as boolean },
                  })
                }
              />
              <Label htmlFor="isFresher">I am a fresher (no previous employment)</Label>
            </div>

            {!formData.previousEmployment.isFresher && (
              <div>
                <h3 className="text-lg font-semibold">Previous Employment</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="company">Company Name</Label>
                    <Input
                      id="company"
                      value={formData.previousEmployment.company}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          previousEmployment: { ...formData.previousEmployment, company: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastPosition">Position</Label>
                    <Input
                      id="lastPosition"
                      value={formData.previousEmployment.position}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          previousEmployment: { ...formData.previousEmployment, position: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="duration">Duration</Label>
                    <Input
                      id="duration"
                      value={formData.previousEmployment.duration}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          previousEmployment: { ...formData.previousEmployment, duration: e.target.value },
                        })
                      }
                      placeholder="e.g., 2020-2023"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastSalary">Last Salary</Label>
                    <Input
                      id="lastSalary"
                      value={formData.previousEmployment.lastSalary}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          previousEmployment: { ...formData.previousEmployment, lastSalary: e.target.value },
                        })
                      }
                      placeholder="e.g., ₹12,00,000"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex space-x-4">
            <Button onClick={handleSubmit}>
              <Save className="h-4 w-4 mr-2" />
              SAVE EMPLOYEE
            </Button>
            <Button variant="outline" onClick={() => setActiveTab("employees")}>
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
