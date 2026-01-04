import { Card, CardContent } from "@/components/ui/card"
import { FileCode, Lightbulb, Rocket } from "lucide-react"

export function FeaturedContent() {
  const content = [
    {
      icon: FileCode,
      title: "MERN Roadmap 2024",
      description: "Complete guide from zero to full-stack developer",
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/30",
    },
    {
      icon: Lightbulb,
      title: "VS Code Tips",
      description: "Essential shortcuts and extensions for productivity",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      borderColor: "border-secondary/30",
    },
    {
      icon: Rocket,
      title: "Billing App Demo",
      description: "Build a real-world MERN stack billing application",
      color: "text-accent",
      bgColor: "bg-accent/10",
      borderColor: "border-accent/30",
    },
  ]

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-6 mb-12">
          <h2 className="text-3xl md:text-5xl font-bold">
            <span className="text-secondary glow-text">Featured Content</span>
          </h2>
          <p className="text-xl text-muted-foreground">Popular posts from our Instagram</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {content.map((item, index) => (
            <Card
              key={index}
              className={`neon-border bg-card border ${item.borderColor} hover:scale-105 transition-all duration-300`}
            >
              <CardContent className="p-6 space-y-4">
                <div className={`p-4 rounded-lg ${item.bgColor} inline-block`}>
                  <item.icon className={`h-8 w-8 ${item.color}`} />
                </div>
                <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                <div className="pt-2">
                  <span className={`text-sm ${item.color} font-medium`}>View on Instagram →</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
