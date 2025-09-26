"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
// If the Input component exists elsewhere, update the import path accordingly, for example:
import { Input } from "../components/ui/input"
// Or, if you need to create a simple Input component, you can do so as follows:

// import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select"
import { Textarea } from "@/components/ui/textarea"
import { Phone, MapPin, Mail, ExternalLink } from "lucide-react"

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "",
    location: "",
    budget: "",
    projectSize: "",
    preferredStartDate: "",
    desiredCompletionDate: "",
    message: "",
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  return (
   <div className="flex min-h-screen">
  {/* Left side - Contact Info */}
  <div
    className="w-1/2 text-white p-12 flex flex-col justify-center relative overflow-hidden"
    style={{
      backgroundImage: "url('/images/bui.jpg')", // replace with your image path
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    }}
  >
    {/* Overlay for aesthetic opacity */}
    <div className="absolute inset-0 bg-black/50"></div>

    {/* Diagonal lines pattern (optional, above overlay) */}
    <div className="absolute inset-0 opacity-10">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 20px,
            rgba(255, 255, 255, 0.05) 20px,
            rgba(255, 255, 255, 0.05) 22px
          )`,
        }}
      />
    </div>
        <div className="relative z-10 space-y-12">
          {/* Phone */}
          <div className="flex items-center space-x-4">
            <Phone className="w-5 h-5" />
            <div>
              <div className="text-sm text-gray-300 uppercase tracking-wide">PHONE</div>
              <div className="text-xl font-light">(217) 555-0134</div>
            </div>
          </div>

          {/* Address */}
          <div className="flex items-start space-x-4">
            <MapPin className="w-5 h-5 mt-1" />
            <div>
              <div className="text-sm text-gray-300 uppercase tracking-wide">VISIT US</div>
              <div className="text-xl font-light leading-relaxed">
                Acme Architecture 123 Main St Springfield, IL 62701
              </div>
              <button className="flex items-center space-x-2 text-sm text-gray-300 hover:text-white mt-2 transition-colors">
                <span>SEE ON MAP</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-center space-x-4">
            <Mail className="w-5 h-5" />
            <div>
              <div className="text-sm text-gray-300 uppercase tracking-wide">EMAIL</div>
              <div className="text-xl font-light">contact@acmearchitecture.com</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="w-1/2 bg-white p-12">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">GET A FREE QUOTE</h1>
          <p className="text-gray-600 mb-8 leading-relaxed">
            We're excited to connect with you! Fill out the form below, and let's embark on the journey of turning your
            vision into a reality.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name and Phone row */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label htmlFor="name" className="text-sm font-medium text-gray-700 mb-2 block">
                  Name
                </Label>
                <Input
                  id="name"
                  placeholder="Jane Smith"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="h-12"
                />
              </div>
              <div>
                <Label htmlFor="phone" className="text-sm font-medium text-gray-700 mb-2 block">
                  Phone
                </Label>
                <Input
                  id="phone"
                  placeholder="(123) 456-7890"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className="h-12"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <Label htmlFor="email" className="text-sm font-medium text-gray-700 mb-2 block">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="jane@framer.com"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="h-12"
              />
            </div>

            {/* Project type */}
            <div>
              <Label htmlFor="project-type" className="text-sm font-medium text-gray-700 mb-2 block">
                Project type
              </Label>
              <Select onValueChange={(value) => handleInputChange("projectType", value)}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="residential">Residential</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                  <SelectItem value="renovation">Renovation</SelectItem>
                  <SelectItem value="new-construction">New Construction</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Location, Budget, Project Size row */}
            <div className="grid grid-cols-3 gap-6">
              <div>
                <Label htmlFor="location" className="text-sm font-medium text-gray-700 mb-2 block">
                  Location
                </Label>
                <Input
                  id="location"
                  placeholder="City, State"
                  value={formData.location}
                  onChange={(e) => handleInputChange("location", e.target.value)}
                  className="h-12"
                />
              </div>
              <div>
                <Label htmlFor="budget" className="text-sm font-medium text-gray-700 mb-2 block">
                  Budget
                </Label>
                <Input
                  id="budget"
                  placeholder="Enter your budget"
                  value={formData.budget}
                  onChange={(e) => handleInputChange("budget", e.target.value)}
                  className="h-12"
                />
              </div>
              <div>
                <Label htmlFor="project-size" className="text-sm font-medium text-gray-700 mb-2 block">
                  Project Size (SQFT)
                </Label>
                <Input
                  id="project-size"
                  placeholder="e.g., 1500"
                  value={formData.projectSize}
                  onChange={(e) => handleInputChange("projectSize", e.target.value)}
                  className="h-12"
                />
              </div>
            </div>

            {/* Date fields row */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label htmlFor="start-date" className="text-sm font-medium text-gray-700 mb-2 block">
                  Preferred Start Date
                </Label>
                <Input
                  id="start-date"
                  type="date"
                  placeholder="dd-mm-yyyy"
                  value={formData.preferredStartDate}
                  onChange={(e) => handleInputChange("preferredStartDate", e.target.value)}
                  className="h-12"
                />
              </div>
              <div>
                <Label htmlFor="completion-date" className="text-sm font-medium text-gray-700 mb-2 block">
                  Desired Completion Date
                </Label>
                <Input
                  id="completion-date"
                  type="date"
                  placeholder="dd-mm-yyyy"
                  value={formData.desiredCompletionDate}
                  onChange={(e) => handleInputChange("desiredCompletionDate", e.target.value)}
                  className="h-12"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <Label htmlFor="message" className="text-sm font-medium text-gray-700 mb-2 block">
                Message
              </Label>
              <Textarea
                id="message"
                placeholder="Write your message here"
                value={formData.message}
                onChange={(e) => handleInputChange("message", e.target.value)}
                className="min-h-[120px] resize-none"
              />
            </div>

            {/* Submit button */}
            <Button type="submit" className="w-full h-14 bg-gray-900 hover:bg-gray-800 text-white font-medium text-lg">
              Request Free Estimate
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
