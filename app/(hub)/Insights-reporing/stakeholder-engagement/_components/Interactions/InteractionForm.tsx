"use client"
import * as React from "react"
// import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { format } from "date-fns"
import { Button } from "@/components/common"

interface InteractionFormProps {
  onClose: () => void;
}

function InteractionForm({ onClose }: InteractionFormProps) {
  const [formData, setFormData] = React.useState({
    title: "",
    status: "",
    interactionType: "",
    impactLevel: "",
    relationship: "",
    priority: "",
    category: "",
    team: "",
    regulatory: "",
    location: "",
    description: "",
  })
  const [isLoading, setIsLoading] = React.useState(false)

  const today = format(new Date(), "yyyy-MM-dd")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    console.log("Form Data:", formData)

    setFormData({
      title: "",
      status: "",
      interactionType: "",
      impactLevel: "",
      relationship: "",
      priority: "",
      category: "",
      team: "",
      regulatory: "",
      location: "",
      description: "",
    })
    onClose()
    setIsLoading(false)
  }

  return (
    <div className="mt-4">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4">
          <div className="flex flex-col flex-1 gap-2">
            <Label htmlFor="title">Interaction Title</Label>
            <Input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter interaction title"
              disabled={isLoading}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="text"
              value={today}
              disabled
              className="bg-gray-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="interactionType">Interaction Type</Label>
            <Select
              name="interactionType"
              onValueChange={(value) => handleSelectChange("interactionType", value)}
              disabled={isLoading}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="environmental">Environmental Concern</SelectItem>
                <SelectItem value="social">Social Responsibility</SelectItem>
                <SelectItem value="governance">Governance & Compliance</SelectItem>
                <SelectItem value="general-inquiry-feedback">General Inquiry & Feedback</SelectItem>
                <SelectItem value="ict-it-incident">ICT/IT Incident</SelectItem>
                <SelectItem value="site-facility-incident">Site/Facility Incident</SelectItem>
                <SelectItem value="safety-incident">Safety Incident</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="impactLevel">Impact Level</Label>
            <Select
              name="impactLevel"
              onValueChange={(value) => handleSelectChange("impactLevel", value)}
              disabled={isLoading}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select impact" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="relationship">Relationship</Label>
            <Select
              name="relationship"
              onValueChange={(value) => handleSelectChange("relationship", value)}
              disabled={isLoading}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select relationship" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="shareholders">Shareholders</SelectItem>
                <SelectItem value="investors">Investors</SelectItem>
                <SelectItem value="employees">Employees</SelectItem>
                <SelectItem value="customers">Customers</SelectItem>
                <SelectItem value="suppliers">Suppliers</SelectItem>
                <SelectItem value="communities">Communities</SelectItem>
                <SelectItem value="government">Government</SelectItem>
                <SelectItem value="other">Other</SelectItem>

              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <div className="flex flex-col gap-2">
            <Label htmlFor="priority">Priority</Label>
            <Select
              name="priority"
              onValueChange={(value) => handleSelectChange("priority", value)}
              disabled={isLoading}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="category">Category</Label>
            <Select
              name="category"
              onValueChange={(value) => handleSelectChange("category", value)}
              disabled={isLoading}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="general-inquiry">General Inquiry</SelectItem>
                <SelectItem value="complaint-concern">Complaint or Concern</SelectItem>
                <SelectItem value="suggestion-idea">Suggestion or Idea</SelectItem>
                <SelectItem value="praise-positive">Praise & Positive Feedback</SelectItem>
                <SelectItem value="esg-environmental-impact">ESG Environmental Impact</SelectItem>
                <SelectItem value="esg-social-responsibility">ESG Social Responsibility</SelectItem>
                <SelectItem value="esg-governance-ethics">ESG Governance & Ethics</SelectItem>
                <SelectItem value="supply-chain-vendor-risk">Supply Chain/Vendor Risk</SelectItem>
                <SelectItem value="whistleblowing-fraud">Whistleblowing Fraud</SelectItem>
                <SelectItem value="whistleblowing-corruption">Whistleblowing Corruption</SelectItem>
                <SelectItem value="whistleblowing-ethics-breach">Whistleblowing Ethics Breach</SelectItem>
                <SelectItem value="whistleblowing-esg-misrepresentation">
                  Whistleblowing ESG Misrepresentation
                </SelectItem>

              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="team">Team</Label>
            <Select
              name="team"
              onValueChange={(value) => handleSelectChange("team", value)}
              disabled={isLoading}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select team" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="it-security">IT Security</SelectItem>
                <SelectItem value="ehs">Environmental Health & Safety</SelectItem>
                <SelectItem value="facilities">Facilities Management</SelectItem>
                <SelectItem value="risk-management">Risk Management</SelectItem>
                <SelectItem value="finance-internal-audit">Finance & Internal Audit</SelectItem>
                <SelectItem value="esg-team">ESG Team</SelectItem>
                <SelectItem value="legal-compliance">Legal & Compliance</SelectItem>
                <SelectItem value="safeguarding">Safeguarding</SelectItem>
                <SelectItem value="insurance">Insurance</SelectItem>
                <SelectItem value="executive-hs">Executive Health & Safety</SelectItem>
                <SelectItem value="customer-success">Customer Success</SelectItem>

              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="regulatory">Regulatory</Label>
            <Select
              name="regulatory"
              onValueChange={(value) => handleSelectChange("regulatory", value)}
              disabled={isLoading}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select regulatory" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hiqa">HIQA</SelectItem>
                <SelectItem value="hsa">HSA</SelectItem>
                <SelectItem value="tusla">Tusla</SelectItem>
                <SelectItem value="safeguarding">Safeguarding</SelectItem>
                <SelectItem value="insurance">Insurance</SelectItem>
                <SelectItem value="dora">DORA</SelectItem>

              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              name="location"
              type="text"
              value={formData.location}
              onChange={handleInputChange}
              placeholder="Enter location"
              disabled={isLoading}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="description">Interaction Description</Label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            className="w-full border border-gray-300 rounded-md p-2 min-h-[100px]"
            placeholder="Enter description"
            disabled={isLoading}
          />
        </div>

        <div className="flex justify-between">
          <Button
            type="button"
            variant="outlined"
            onClick={onClose}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button type="submit" variant="PRIMARY" disabled={isLoading}>
            {isLoading ? "Submitting..." : "Submit"}
          </Button>
        </div>
      </form>
    </div>
  )
}

export default InteractionForm