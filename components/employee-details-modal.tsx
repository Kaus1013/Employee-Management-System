"use client"

import { useState } from "react"
import { X, Edit, Save, Download, PrinterIcon as Print, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"


export function EmployeeDetailsModal({ employee, onClose, onUpdate }: any) {
  const [editMode, setEditMode] = useState(false)
  const [formData, setFormData] = useState(employee)

const handleSave = async () => {
  try {
    const response = await fetch(`http://192.168.0.112:5000/update-employee/${formData.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        dimPersonalInfo: formData.personalInfo  // ✅ send only personal info
      }),
    });

    if (!response.ok) {
      let errorMsg = "Failed to update employee";
      try {
        const errorData = await response.json();
        errorMsg = errorData.message || JSON.stringify(errorData) || errorMsg;
        console.error("Backend error (JSON):", errorData);
      } catch (jsonErr) {
        const text = await response.text();
        errorMsg += `: ${text}`;
        console.error("Backend error (text):", text);
      }
      alert(errorMsg);
      throw new Error(errorMsg);
    }

    const updatedEmployee = await response.json();
    onUpdate(updatedEmployee);
    setEditMode(false);
    console.log("✅ Employee updated successfully");
  } catch (error: any) {
    console.error("❌ Error updating employee:", error);
    if (error.message) {
      alert(error.message);
    } else {
      alert("Failed to save employee data");
    }
  }
};



  const handleFileUpload = (category: string, docType: string) => {
    // Mock file upload - in real app, handle actual file upload
    const newDoc = {
      name: `${docType} - Updated`,
      type: "PDF",
      uploadDate: new Date().toISOString().split("T")[0],
      mandatory: true,
    }

    const updatedDocs = { ...formData.documents }
    updatedDocs[category] = [...updatedDocs[category], newDoc]
    setFormData({ ...formData, documents: updatedDocs })
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-6xl max-h-[95vh] overflow-y-auto">
        <CardHeader className="sticky top-0 bg-white border-b z-10">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-xl">{formData.personalInfo.fullName}</CardTitle>
              <CardDescription>Employee ID: {formData.id}</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              {editMode ? (
                <>
                  <Button onClick={handleSave} size="sm">
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </Button>
                  <Button variant="outline" onClick={() => setEditMode(false)} size="sm">
                    Cancel
                  </Button>
                </>
              ) : (
                <>
                  <Button onClick={() => setEditMode(true)} size="sm">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                </>
              )}
              <Button variant="outline" onClick={onClose} size="sm">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          <Tabs defaultValue="personal" className="space-y-4">
            <TabsList className="grid w-full grid-cols-7">
              <TabsTrigger value="personal">Personal</TabsTrigger>
              <TabsTrigger value="job">Job Details</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="bank">Bank Details</TabsTrigger>
              <TabsTrigger value="employment">Education</TabsTrigger>
            </TabsList>

            <TabsContent value="personal" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>
                      Basic Information <span className="text-red-500">*</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>
                          Full Name <span className="text-red-500">*</span>
                        </Label>
                        {editMode ? (
                          <Input
                            value={formData.personalInfo.fullName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                personalInfo: { ...formData.personalInfo, fullName: e.target.value },
                              })
                            }
                            required
                          />
                        ) : (
                          <p className="font-medium">{formData.personalInfo.fullName}</p>
                        )}
                      </div>
                      <div>
                        <Label>Employee ID</Label>
                        <p className="font-medium">{formData.id}</p>
                      </div>
                      <div>
                        <Label>
                          Date of Birth <span className="text-red-500">*</span>
                        </Label>
                        {editMode ? (
                          <Input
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
                        ) : (
                          <p className="font-medium">{formData.personalInfo.dateOfBirth}</p>
                        )}
                      </div>
                      <div>
                        <Label>
                          Gender <span className="text-red-500">*</span>
                        </Label>
                        {editMode ? (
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
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Male">Male</SelectItem>
                              <SelectItem value="Female">Female</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        ) : (
                          <p className="font-medium">{formData.personalInfo.gender}</p>
                        )}
                      </div>
                      <div>
                        <Label>
                          Blood Group <span className="text-red-500">*</span>
                        </Label>
                        {editMode ? (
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
                              <SelectValue />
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
                        ) : (
                          <p className="font-medium">{formData.personalInfo.bloodGroup}</p>
                        )}
                      </div>
                      <div>
                        <Label>
                          Marital Status <span className="text-red-500">*</span>
                        </Label>
                        {editMode ? (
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
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Single">Single</SelectItem>
                              <SelectItem value="Married">Married</SelectItem>
                              <SelectItem value="Divorced">Divorced</SelectItem>
                              <SelectItem value="Widowed">Widowed</SelectItem>
                            </SelectContent>
                          </Select>
                        ) : (
                          <p className="font-medium">{formData.personalInfo.maritalStatus}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>
                      Contact Information <span className="text-red-500">*</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>
                        Official Email <span className="text-red-500">*</span>
                      </Label>
                      {editMode ? (
                        <Input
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
                      ) : (
                        <p className="font-medium">{formData.personalInfo.email}</p>
                      )}
                    </div>
                    <div>
                      <Label>
                        Personal Email <span className="text-red-500">*</span>
                      </Label>
                      {editMode ? (
                        <Input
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
                      ) : (
                        <p className="font-medium">{formData.personalInfo.personalEmail}</p>
                      )}
                    </div>
                    <div>
                      <Label>
                        Contact Number <span className="text-red-500">*</span>
                      </Label>
                      {editMode ? (
                        <Input
                          value={formData.personalInfo.contactNumber}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              personalInfo: { ...formData.personalInfo, contactNumber: e.target.value },
                            })
                          }
                          required
                        />
                      ) : (
                        <p className="font-medium">{formData.personalInfo.contactNumber}</p>
                      )}
                    </div>
                    <div>
                      <Label>
                        Current Address <span className="text-red-500">*</span>
                      </Label>
                      {editMode ? (
                        <Textarea
                          value={formData.personalInfo.currentAddress}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              personalInfo: { ...formData.personalInfo, currentAddress: e.target.value },
                            })
                          }
                          required
                        />
                      ) : (
                        <p className="font-medium">{formData.personalInfo.currentAddress}</p>
                      )}
                    </div>
                    <div>
                      <Label>
                        Permanent Address <span className="text-red-500">*</span>
                      </Label>
                      {editMode ? (
                        <Textarea
                          value={formData.personalInfo.permanentAddress}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              personalInfo: { ...formData.personalInfo, permanentAddress: e.target.value },
                            })
                          }
                          required
                        />
                      ) : (
                        <p className="font-medium">{formData.personalInfo.permanentAddress}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>

                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle>
                      Emergency Contact <span className="text-red-500">*</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label>
                          Name <span className="text-red-500">*</span>
                        </Label>
                        {editMode ? (
                          <Input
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
                        ) : (
                          <p className="font-medium">{formData.personalInfo.emergencyContact.name}</p>
                        )}
                      </div>
                      <div>
                        <Label>
                          Relationship <span className="text-red-500">*</span>
                        </Label>
                        {editMode ? (
                          <Input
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
                        ) : (
                          <p className="font-medium">{formData.personalInfo.emergencyContact.relationship}</p>
                        )}
                      </div>
                      <div>
                        <Label>
                          Contact Number <span className="text-red-500">*</span>
                        </Label>
                        {editMode ? (
                          <Input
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
                        ) : (
                          <p className="font-medium">{formData.personalInfo.emergencyContact.contactNumber}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="job" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Position Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Position</Label>
                        {editMode ? (
                          <Input
                            value={formData.jobDetails.position}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                jobDetails: { ...formData.jobDetails, position: e.target.value },
                              })
                            }
                          />
                        ) : (
                          <p className="font-medium">{formData.jobDetails.position}</p>
                        )}
                      </div>
                      <div>
                        <Label>Department</Label>
                        {editMode ? (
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
                              <SelectValue />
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
                        ) : (
                          <p className="font-medium">{formData.jobDetails.department}</p>
                        )}
                      </div>
                      <div>
                        <Label>Join Date</Label>
                        {editMode ? (
                          <Input
                            type="date"
                            value={formData.jobDetails.joinDate}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                jobDetails: { ...formData.jobDetails, joinDate: e.target.value },
                              })
                            }
                          />
                        ) : (
                          <p className="font-medium">{formData.jobDetails.joinDate}</p>
                        )}
                      </div>
                      <div>
                        <Label>Employment Type</Label>
                        {editMode ? (
                          <Select
                            value={formData.jobDetails.employmentType}
                            onValueChange={(value) =>
                              setFormData({
                                ...formData,
                                jobDetails: { ...formData.jobDetails, employmentType: value },
                              })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Full-time">Full-time</SelectItem>
                              <SelectItem value="Part-time">Part-time</SelectItem>
                              <SelectItem value="Contract">Contract</SelectItem>
                              <SelectItem value="Intern">Intern</SelectItem>
                            </SelectContent>
                          </Select>
                        ) : (
                          <p className="font-medium">{formData.jobDetails.employmentType}</p>
                        )}
                      </div>
                      <div>
                        <Label>Reporting Manager</Label>
                        {editMode ? (
                          <Input
                            value={formData.jobDetails.reportingManager}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                jobDetails: { ...formData.jobDetails, reportingManager: e.target.value },
                              })
                            }
                          />
                        ) : (
                          <p className="font-medium">{formData.jobDetails.reportingManager}</p>
                        )}
                      </div>
                      <div>
                        <Label>Work Location</Label>
                        {editMode ? (
                          <Input
                            value={formData.jobDetails.workLocation}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                jobDetails: { ...formData.jobDetails, workLocation: e.target.value },
                              })
                            }
                          />
                        ) : (
                          <p className="font-medium">{formData.jobDetails.workLocation}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Employment Status</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">

                    <div>
                      <Label>Probation Period</Label>
                      {editMode ? (
                        <Input
                          value={formData.jobDetails.probationPeriod}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              jobDetails: { ...formData.jobDetails, probationPeriod: e.target.value },
                            })
                          }
                        />
                      ) : (
                        <p className="font-medium">{formData.jobDetails.probationPeriod}</p>
                      )}
                    </div>
                    <div>
                      <Label>Notice Period</Label>
                      {editMode ? (
                        <Input
                          value={formData.jobDetails.noticePeriod}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              jobDetails: { ...formData.jobDetails, noticePeriod: e.target.value },
                            })
                          }
                        />
                      ) : (
                        <p className="font-medium">{formData.jobDetails.noticePeriod}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

          <TabsContent value="documents" className="space-y-4">
  <div className="space-y-6">
    {Object.entries(formData.documents || {}).map(([category, docs]: [string, any]) => (
      <Card key={category}>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="capitalize">
              {category.replace(/([A-Z])/g, " $1").trim()}
              {category === "identityProofs" && <span className="text-red-500 ml-1">*</span>}
            </CardTitle>
            {editMode && (
              <Button size="sm" onClick={() => handleFileUpload(category, "New Document")}>
                <Upload className="h-4 w-4 mr-2" />
                Upload
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(Array.isArray(docs) ? docs : [])
              .filter((doc: any) => doc.name !== "Digital Identity")
              .map((doc: any, index: number) => (
                <div key={index} className="border rounded-lg p-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium text-sm flex items-center">
                        {doc.name}
                        {doc.mandatory && <span className="text-red-500 ml-1">*</span>}
                      </p>
                      <p className="text-xs text-gray-600">{doc.type}</p>
                      <p className="text-xs text-gray-500">Uploaded: {doc.uploadDate}</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      <Download className="h-3 w-3 mr-1" />
                      Download
                    </Button>
                    {editMode && (
                      <Button size="sm" variant="outline" className="text-red-600 bg-transparent">
                        <X className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    ))}
  </div>
</TabsContent>

            <TabsContent value="bank" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Bank Account Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Account Number</Label>
                      {editMode ? (
                        <Input
                          value={formData.bankDetails.accountNumber}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              bankDetails: { ...formData.bankDetails, accountNumber: e.target.value },
                            })
                          }
                        />
                      ) : (
                        <p className="font-medium">****{formData.bankDetails.accountNumber.slice(-4)}</p>
                      )}
                    </div>
                    <div>
                      <Label>Bank Name</Label>
                      {editMode ? (
                        <Input
                          value={formData.bankDetails.bankName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              bankDetails: { ...formData.bankDetails, bankName: e.target.value },
                            })
                          }
                        />
                      ) : (
                        <p className="font-medium">{formData.bankDetails.bankName}</p>
                      )}
                    </div>
                    <div>
                      <Label>Branch</Label>
                      {editMode ? (
                        <Input
                          value={formData.bankDetails.branch}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              bankDetails: { ...formData.bankDetails, branch: e.target.value },
                            })
                          }
                        />
                      ) : (
                        <p className="font-medium">{formData.bankDetails.branch}</p>
                      )}
                    </div>
                    <div>
                      <Label>IFSC Code</Label>
                      {editMode ? (
                        <Input
                          value={formData.bankDetails.ifscCode}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              bankDetails: { ...formData.bankDetails, ifscCode: e.target.value },
                            })
                          }
                        />
                      ) : (
                        <p className="font-medium">{formData.bankDetails.ifscCode}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="employment" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Educational Background</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="border-l-4 border-blue-500 pl-4">
                        <h4 className="font-semibold">Post Graduation</h4>
                        <p className="text-sm text-gray-600">{formData.educationalDetails.postGraduation.degree}</p>
                        <p className="text-sm text-gray-600">{formData.educationalDetails.postGraduation.college}</p>
                        <p className="text-sm text-gray-600">
                          CGPA: {formData.educationalDetails.postGraduation.cgpa} (
                          {formData.educationalDetails.postGraduation.year})
                        </p>
                      </div>
                      <div className="border-l-4 border-green-500 pl-4">
                        <h4 className="font-semibold">Graduation</h4>
                        <p className="text-sm text-gray-600">{formData.educationalDetails.graduation.degree}</p>
                        <p className="text-sm text-gray-600">{formData.educationalDetails.graduation.college}</p>
                        <p className="text-sm text-gray-600">
                          CGPA: {formData.educationalDetails.graduation.cgpa} (
                          {formData.educationalDetails.graduation.year})
                        </p>
                      </div>
                      <div className="border-l-4 border-orange-500 pl-4">
                        <h4 className="font-semibold">12th/PUC</h4>
                        <p className="text-sm text-gray-600">{formData.educationalDetails.twelfth.school}</p>
                        <p className="text-sm text-gray-600">{formData.educationalDetails.twelfth.board}</p>
                        <p className="text-sm text-gray-600">
                          Percentage: {formData.educationalDetails.twelfth.percentage} (
                          {formData.educationalDetails.twelfth.year})
                        </p>
                      </div>
                      <div className="border-l-4 border-purple-500 pl-4">
                        <h4 className="font-semibold">10th</h4>
                        <p className="text-sm text-gray-600">{formData.educationalDetails.tenth.school}</p>
                        <p className="text-sm text-gray-600">{formData.educationalDetails.tenth.board}</p>
                        <p className="text-sm text-gray-600">
                          Percentage: {formData.educationalDetails.tenth.percentage} (
                          {formData.educationalDetails.tenth.year})
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle>Identity Proofs</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <Label>Aadhar Number</Label>
                        <p className="font-medium">****-****-{formData.identityProofs.aadharNumber.slice(-4)}</p>
                      </div>
                      <div>
                        <Label>PAN Number</Label>
                        <p className="font-medium">{formData.identityProofs.panNumber}</p>
                      </div>
                      <div>
                        <Label>Passport Number</Label>
                        <p className="font-medium">{formData.identityProofs.passportNumber}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
