export type Employee = {
  id: string
  status?: string
  personalInfo?: {
    fullName: string
  }
  jobDetails?: {
    department: string
    position: string
  }
  bankDetails?: {
    salary: number
  }
}
