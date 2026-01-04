"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Download } from "lucide-react"
import { useState } from "react"

export function LeadMagnet() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Add email capture logic here
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <Card className="neon-border bg-card border-accent/50">
          <CardContent className="p-8 md:p-12 text-center space-y-6">
            <div className="flex justify-center">
              <div className="p-4 rounded-full bg-accent/10 border border-accent/30">
                <Download className="h-10 w-10 text-accent glow-text" />
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold">
              <span className="text-accent glow-text">Free MERN Roadmap PDF</span>
            </h2>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Get your complete step-by-step guide to mastering the MERN stack
            </p>

            <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-input border-border text-foreground placeholder:text-muted-foreground h-12"
              />
              <Button
                type="submit"
                size="lg"
                className="w-full neon-border bg-accent text-accent-foreground hover:bg-accent/90"
              >
                {submitted ? "✓ Sent to your email!" : "Download Free Roadmap"}
              </Button>
            </form>

            <p className="text-sm text-muted-foreground">No spam, just clean code tips 🚀</p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
