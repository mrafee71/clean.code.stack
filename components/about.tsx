import { Baby, GraduationCap, Laptop } from "lucide-react"

export function About() {
  const features = [
    { icon: Baby, label: "Beginner-Friendly" },
    { icon: GraduationCap, label: "Learn by Doing" },
    { icon: Laptop, label: "Real Projects" },
  ]

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-6 mb-12">
          <h2 className="text-3xl md:text-5xl font-bold">
            <span className="text-primary glow-text">What We Teach</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Mini roadmaps · Project breakdowns · Bug fixes & tips
          </p>
        </div>

        {/* Audience icons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="neon-border rounded-lg bg-card p-8 text-center space-y-4 hover:scale-105 transition-transform duration-300"
            >
              <div className="flex justify-center">
                <div className="p-4 rounded-full bg-primary/10 border border-primary/30">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground">{feature.label}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
